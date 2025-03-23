/**
 * Main JavaScript File
 */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  setupMobileNav();
  
  // Syntax highlighting enhancements
  setupSyntaxHighlighting();
  
  // Add copy code button to code blocks
  setupCodeCopyButtons();
  
  // Smooth scrolling for anchor links
  setupSmoothScrolling();
  
  // Table of contents highlighting
  setupTableOfContents();
});

/**
 * Setup mobile navigation
 */
function setupMobileNav() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavClose = document.querySelector('.mobile-nav-close');
  
  if (!mobileToggle || !mobileNav) return;
  
  mobileToggle.addEventListener('click', () => {
    mobileNav.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  
  mobileNavClose.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  });
  
  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('active') && 
        !mobileNav.contains(e.target) && 
        e.target !== mobileToggle) {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/**
 * Setup syntax highlighting enhancements
 */
function setupSyntaxHighlighting() {
  // Add language class to code blocks
  document.querySelectorAll('pre.highlight').forEach(pre => {
    const code = pre.querySelector('code');
    if (code) {
      const language = code.className.match(/language-(\w+)/);
      if (language) {
        pre.setAttribute('data-language', language[1].toUpperCase());
      }
    }
  });
}

/**
 * Setup code copy buttons
 */
function setupCodeCopyButtons() {
  document.querySelectorAll('pre.highlight').forEach(pre => {
    const header = document.createElement('div');
    header.className = 'highlight-header';
    
    const copyButton = document.createElement('button');
    copyButton.className = 'copy-button';
    copyButton.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
      </svg>
      <span>Copy</span>
    `;
    
    copyButton.addEventListener('click', () => {
      const code = pre.querySelector('code').innerText.trim();
      navigator.clipboard.writeText(code).then(() => {
        copyButton.classList.add('copied');
        copyButton.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Copied!</span>
        `;
        
        setTimeout(() => {
          copyButton.classList.remove('copied');
          copyButton.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy</span>
          `;
        }, 2000);
      });
    });
    
    header.appendChild(copyButton);
    pre.appendChild(header);
  });
}

/**
 * Setup smooth scrolling for anchor links
 */
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        window.scrollTo({
          top: targetElement.offsetTop - 100, // Header offset
          behavior: 'smooth'
        });
        
        // Update URL without page jump
        if (history.pushState) {
          history.pushState(null, null, targetId);
        } else {
          location.hash = targetId;
        }
      }
    });
  });
}

/**
 * Setup table of contents highlighting
 */
function setupTableOfContents() {
  const tableOfContents = document.querySelector('.table-of-contents');
  if (!tableOfContents) return;
  
  const headings = document.querySelectorAll('h2, h3, h4');
  const tocLinks = document.querySelectorAll('.table-of-contents a');
  
  if (headings.length === 0 || tocLinks.length === 0) return;
  
  const headingPositions = Array.from(headings).map(heading => {
    return {
      id: heading.id,
      top: heading.offsetTop - 120 // Header offset + buffer
    };
  });
  
  function updateToc() {
    const scrollPosition = window.scrollY;
    
    // Find the current heading
    let currentHeadingIndex = headingPositions.findIndex(heading => heading.top > scrollPosition);
    if (currentHeadingIndex === -1) {
      currentHeadingIndex = headingPositions.length;
    }
    currentHeadingIndex = Math.max(0, currentHeadingIndex - 1);
    
    // Update TOC active state
    tocLinks.forEach(link => link.classList.remove('active'));
    
    if (currentHeadingIndex >= 0 && currentHeadingIndex < headingPositions.length) {
      const currentHeadingId = headingPositions[currentHeadingIndex].id;
      const activeLink = document.querySelector(`.table-of-contents a[href="#${currentHeadingId}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  }
  
  window.addEventListener('scroll', updateToc);
  updateToc(); // Initial update
} 