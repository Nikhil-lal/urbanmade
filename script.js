
document.addEventListener('DOMContentLoaded', () => {
    
    // ---------------------------------
    // 1. Mobile Menu Toggle Logic
    // ---------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    
    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });

        // Close menu when a link is clicked (single-page site)
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
            });
        });
    }

    // ---------------------------------
    // 2. FAQ Accordion Logic
    // ---------------------------------
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Toggle the 'active' class on the current item
            item.classList.toggle('active');

            // Optional: Close other open FAQ items
            // faqItems.forEach(otherItem => {
            //     if (otherItem !== item) {
            //         otherItem.classList.remove('active');
            //     }
            // });
        });
    });

    // ---------------------------------
    // 3. Animation: Reveal on Scroll Logic
    // ---------------------------------

    const elementsToAnimate = document.querySelectorAll('.reveal, .slide-up, .fade-in');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If the element is currently visible in the viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Stop observing the element once it has been revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Root margin pulls the trigger point up (or down). 
        // 0px means when the top/bottom edge touches the viewport edge.
        // -50px means the element must be 50px inside the viewport to trigger.
        rootMargin: '0px', 
        threshold: 0.1 // 10% of the item must be visible
    });

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });

});