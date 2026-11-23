/**
 * Mobile Navigation Fixes
 * This script addresses specific issues with mobile navigation
 */
document.addEventListener('DOMContentLoaded', function() {
  const isSmallScreen = window.innerWidth < 992;
  
  // Add the menu-open class to handle body styling when menu is open
  if (!document.body.classList.contains('has-mobile-menu-class')) {
    document.body.classList.add('has-mobile-menu-class');
    
    // Add styles for when menu is open
    const style = document.createElement('style');
    style.textContent = `
      body.menu-open {
        overflow: hidden !important;
        position: fixed;
        width: 100%;
        height: 100%;
      }
      
      .navbar-collapse {
        display: none;
      }
      
      .navbar-collapse.show {
        display: block;
      }
      
      @media (max-width: 991px) {
        .navbar-toggler:focus {
          outline: none;
          box-shadow: none;
        }
        
        .navbar-collapse {
          transition: transform 0.3s ease;
        }
      }
      
      @media (max-width: 767px) {
        .navbar-collapse {
          transition: transform 0.3s ease;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Ensure the menu collapses properly on mobile
  if (isSmallScreen) {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
      // Make sure the menu is hidden by default on mobile
      navbarCollapse.style.display = 'none';
      navbarCollapse.classList.remove('show');
      
      // Fix toggle button behavior
      navbarToggler.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (navbarCollapse.classList.contains('show')) {
          // Close menu
          navbarCollapse.classList.remove('show');
          document.body.classList.remove('menu-open');
          setTimeout(() => {
            navbarCollapse.style.display = 'none';
          }, 300);
        } else {
          // Open menu
          navbarCollapse.style.display = 'block';
          // Force a reflow for the animation
          navbarCollapse.offsetHeight;
          navbarCollapse.classList.add('show');
          document.body.classList.add('menu-open');
        }
      }, true);
      
      // Close menu when clicking a link
      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', function() {
          if (navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
            document.body.classList.remove('menu-open');
            setTimeout(() => {
              navbarCollapse.style.display = 'none';
            }, 300);
          }
        });
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', function(event) {
        if (navbarCollapse.classList.contains('show') && 
            !event.target.closest('.navbar-collapse') &&
            !event.target.closest('.navbar-toggler')) {
          navbarCollapse.classList.remove('show');
          document.body.classList.remove('menu-open');
          setTimeout(() => {
            navbarCollapse.style.display = 'none';
          }, 300);
        }
      });
    }
  }
}); 