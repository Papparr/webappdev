// Smooth scroll helper function
export const smoothScrollTo = (targetId) => {
    const target = document.querySelector(targetId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

// Intersection Observer configuration
export const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
