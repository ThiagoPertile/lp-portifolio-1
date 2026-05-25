const form = document.getElementById("formLead");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (form) {
	form.addEventListener("submit", function (event) {
		event.preventDefault();

		const name = document.getElementById("nome").value.trim();
		if (!name) {
			return;
		}

		alert("Obrigado, " + name + "! Recebemos seus dados e vamos falar com voce em breve.");
		form.reset();
	});
}

const testimonialCarousel = document.getElementById("testimonialCarousel");

if (testimonialCarousel) {
	const track = testimonialCarousel.querySelector(".carousel-track");
	const slides = Array.from(testimonialCarousel.querySelectorAll(".testimonial-slide"));
	const previousButton = testimonialCarousel.querySelector(".carousel-btn.prev");
	const nextButton = testimonialCarousel.querySelector(".carousel-btn.next");
	const dots = Array.from(document.querySelectorAll(".carousel-dot"));
	let currentSlide = 0;
	let autoplayId = null;

	function updateCarousel() {
		track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
		dots.forEach(function (dot, index) {
			dot.classList.toggle("is-active", index === currentSlide);
		});
	}

	function nextSlide() {
		currentSlide = (currentSlide + 1) % slides.length;
		updateCarousel();
	}

	function startAutoplay() {
		if (reducedMotion) {
			return;
		}
		clearInterval(autoplayId);
		autoplayId = setInterval(nextSlide, 4200);
	}

	function stopAutoplay() {
		clearInterval(autoplayId);
		autoplayId = null;
	}

	previousButton.addEventListener("click", function () {
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
		updateCarousel();
		startAutoplay();
	});

	nextButton.addEventListener("click", function () {
		nextSlide();
		startAutoplay();
	});

	testimonialCarousel.addEventListener("mouseenter", stopAutoplay);
	testimonialCarousel.addEventListener("mouseleave", startAutoplay);
	testimonialCarousel.addEventListener("focusin", stopAutoplay);
	testimonialCarousel.addEventListener("focusout", startAutoplay);

	document.addEventListener("visibilitychange", function () {
		if (document.hidden) {
			stopAutoplay();
		} else {
			startAutoplay();
		}
	});

	updateCarousel();
	startAutoplay();
}

const revealTargets = document.querySelectorAll(
	".hero-grid > div, .hero-grid .lead-card, .result-card, .step, .trust-grid > div, .image-card, .offer, .testimonial-carousel, .carousel-dots, details, .footer-cta"
);

if (revealTargets.length > 0) {
	revealTargets.forEach(function (element, index) {
		element.classList.add("reveal-on-scroll");
		element.style.setProperty("--reveal-delay", (index % 6) * 80 + "ms");
	});

	if (reducedMotion || !("IntersectionObserver" in window)) {
		revealTargets.forEach(function (element) {
			element.classList.add("is-visible");
		});
	} else {
		const revealObserver = new IntersectionObserver(
			function (entries, observer) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
		);

		revealTargets.forEach(function (element) {
			revealObserver.observe(element);
		});
	}
}
