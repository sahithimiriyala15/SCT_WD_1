window.onscroll = function() {
    const nav = document.getElementById('navbar');
    
    // If user scrolls more than 50px down
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
};