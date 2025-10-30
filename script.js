document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when a link is clicked (useful for single-page layout)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // 2. Search Bar Toggle Feature
    const searchToggle = document.getElementById('search-toggle');
    const searchBar = document.getElementById('search-bar');

    if (searchToggle && searchBar) {
        searchToggle.addEventListener('click', () => {
            searchBar.classList.toggle('hidden');
            
            // Optional: Focus on the search input when it opens
            if (!searchBar.classList.contains('hidden')) {
                searchBar.querySelector('input').focus();
            }
        });
    }

    // 3. Simple Form Submission Handling (Placeholder)
    const writingForm = document.querySelector('.writing-form');

    if (writingForm) {
        writingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your story has been submitted (This is a prototype).');
            // In a real application, you would send the data to a server here.
            writingForm.reset();
        });
    }

    // You can add more interactive features here, such as:
    // - Dynamic loading of 'See Other Posts' (AJAX/Fetch)
    // - User authentication logic
    // - Smooth scrolling for navigation links
});