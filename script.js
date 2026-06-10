// JavaScript for smooth scroll animations

document.addEventListener("DOMContentLoaded", () => {
    // Select all elements with the 'fade-in' class
    const faders = document.querySelectorAll('.fade-in');

    // Options for the Intersection Observer
    const appearOptions = {
        threshold: 0.15, // Fire when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Triggers slightly before the element hits the bottom of the screen
    };

    // Create the Intersection Observer
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                // Add the 'visible' class to trigger the CSS animation
                entry.target.classList.add('visible');
                // Stop observing the element once it has faded in
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    // Apply the observer to each fader element
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});