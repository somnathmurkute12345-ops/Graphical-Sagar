/**
 * Visual Studio - Universal Multi-Page Navigation & Contact Validation Controller
 * Handles cross-platform event staging, filtering matrices, and response handling mechanics.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Responsive Dropdown Navigation Controller
    const menuToggleButton = document.getElementById('mobile-menu-btn');
    const mobileNavigationOverlay = document.getElementById('mobile-menu');

    if (menuToggleButton && mobileNavigationOverlay) {
        menuToggleButton.addEventListener('click', (event) => {
            event.stopPropagation();
            mobileNavigationOverlay.classList.toggle('hidden');
        });

        // Close menu automatically on layout body click interaction
        document.body.addEventListener('click', () => {
            if (!mobileNavigationOverlay.classList.contains('hidden')) {
                mobileNavigationOverlay.classList.add('hidden');
            }
        });
    }

    // 2. Active Route Highlighting Engine
    const currentPathname = window.location.pathname.split('/').pop() || 'index.html';
    const dynamicLinks = document.querySelectorAll('header nav ul li a');

    dynamicLinks.forEach(link => {
        const structuralHref = link.getAttribute('href');
        if (structuralHref === currentPathname) {
            link.className = "text-amber-400 font-semibold border-b-2 border-amber-400 pb-1";
        }
    });
});

// 3. Automated Transaction & Project Submission State System
function handleBriefSubmission(event) {
    event.preventDefault();
    const successScreenElement = document.getElementById('form-success-overlay');
    if (successScreenElement) {
        successScreenElement.classList.remove('hidden');
    }
}

function resetBriefForm() {
    const successScreenElement = document.getElementById('form-success-overlay');
    const nativeFormElement = document.querySelector('form');
    
    if (successScreenElement) {
        successScreenElement.classList.add('hidden');
    }
    if (nativeFormElement) {
        nativeFormElement.reset();
    }
}