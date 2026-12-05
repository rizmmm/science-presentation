

const revealElements = document.querySelectorAll(
    '.era-card, .dating-card, .connection-box, .section-heading'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    element.classList.add('reveal');

    observer.observe(element);

});


// IMAGE FALLBACK

document.querySelectorAll('.era-image img').forEach(image => {

    image.addEventListener('error', () => {

        image.alt = 'Image currently unavailable';

        image.style.display = 'none';

        image.parentElement.style.background =
            'linear-gradient(135deg, #465a45, #1c2922)';

    });

});


// CURRENT NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {

    link.addEventListener('click', () => {

        navLinks.forEach(item => item.classList.remove('active'));

        link.classList.add('active');

    });

});
