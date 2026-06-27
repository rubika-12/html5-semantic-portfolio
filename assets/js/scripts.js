document.addEventListener('DOMContentLoaded', () => {
  // Initialize accessibility features
  initThemeToggle();
  initMobileMenu();
  initProjectFilters();
  initContactForm();
});

/* ==========================================================================
   1. Accessible Theme Toggle (Light / Dark Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const liveAnnouncer = document.getElementById('sr-announcer');

  const setTheme = (theme, announce = false) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update theme toggle icons / text
    const themeText = themeToggle.querySelector('.theme-text');
    if (themeText) {
      themeText.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    }
    
    // Update aria-label to let users know what clicking will do
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    
    if (announce && liveAnnouncer) {
      liveAnnouncer.textContent = `Theme changed to ${theme} mode.`;
    }
  };

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  
  setTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme, true);
  });
}

/* ==========================================================================
   2. Accessible Mobile Navigation Menu (Focus Trap & ARIA)
   ========================================================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (!menuToggle || !mainNav) return;

  const navLinks = mainNav.querySelectorAll('a, button');
  const firstFocusable = menuToggle;
  const lastFocusable = navLinks[navLinks.length - 1];

  const toggleMenu = (isOpen) => {
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mainNav.classList.toggle('open', isOpen);
    
    if (isOpen) {
      // Announce menu opening
      document.body.style.overflow = 'hidden';
      // Shift focus to the first link inside the nav
      if (navLinks.length > 0) {
        setTimeout(() => navLinks[0].focus(), 50);
      }
    } else {
      document.body.style.overflow = '';
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    toggleMenu(!isOpen);
  });

  // Close menu on ESC key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) {
      toggleMenu(false);
    }
  });

  // Trap keyboard focus inside mobile menu when active
  mainNav.addEventListener('keydown', (e) => {
    if (!mainNav.classList.contains('open')) return;
    
    if (e.key === 'Tab') {
      // Shift + Tab on first element -> wrap to last
      if (e.shiftKey) {
        if (document.activeElement === navLinks[0]) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } 
      // Tab on last element -> wrap to menu toggle button
      else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });

  // Also trap focus wrap from the toggle button
  menuToggle.addEventListener('keydown', (e) => {
    if (!mainNav.classList.contains('open')) return;
    
    if (e.key === 'Tab' && e.shiftKey) {
      e.preventDefault();
      lastFocusable.focus();
    }
  });
}

/* ==========================================================================
   3. Accessible Project Category Filter (Dynamic ARIA Announcements)
   ========================================================================== */
function initProjectFilters() {
  const filterContainer = document.querySelector('.filter-controls');
  if (!filterContainer) return;

  const filterButtons = filterContainer.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const liveAnnouncer = document.getElementById('sr-announcer');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.getAttribute('data-filter');
      
      // Update ARIA pressed state for buttons
      filterButtons.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      
      let visibleCount = 0;

      // Filter portfolio cards
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Announce the filter results for screen readers
      if (liveAnnouncer) {
        const categoryName = button.textContent.trim();
        liveAnnouncer.textContent = `Showing ${visibleCount} projects categorized as ${categoryName}.`;
      }
    });
  });
}

/* ==========================================================================
   4. Accessible Contact Form (Focus Management, Errors, and Live Validation)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  const liveAnnouncer = document.getElementById('sr-announcer');
  const formStatus = document.getElementById('form-status-message');

  const fields = [
    {
      id: 'name',
      validator: (val) => val.trim().length >= 2,
      errorMsg: 'Name must be at least 2 characters long.'
    },
    {
      id: 'email',
      validator: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      errorMsg: 'Please enter a valid email address.'
    },
    {
      id: 'subject',
      validator: (val) => val.trim().length >= 3,
      errorMsg: 'Subject must be at least 3 characters long.'
    },
    {
      id: 'message',
      validator: (val) => val.trim().length >= 10,
      errorMsg: 'Message must be at least 10 characters long.'
    }
  ];

  // Helper function to validate a single field
  const validateField = (fieldInfo, showFeedback = true) => {
    const input = document.getElementById(fieldInfo.id);
    if (!input) return true;

    const isValid = fieldInfo.validator(input.value);
    const errorContainer = document.getElementById(`${fieldInfo.id}-error`);

    if (!isValid && showFeedback) {
      input.setAttribute('aria-invalid', 'true');
      if (errorContainer) {
        errorContainer.innerHTML = `<span aria-hidden="true">&#9888;</span> ${fieldInfo.errorMsg}`;
        errorContainer.style.display = 'block';
      }
    } else {
      input.setAttribute('aria-invalid', 'false');
      if (errorContainer) {
        errorContainer.textContent = '';
        errorContainer.style.display = 'none';
      }
    }

    return isValid;
  };

  // Add real-time validation feedback on input blur
  fields.forEach(fieldInfo => {
    const input = document.getElementById(fieldInfo.id);
    if (input) {
      input.addEventListener('blur', () => {
        validateField(fieldInfo, true);
      });
      // Clear errors immediately on typing
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(fieldInfo, false);
        }
      });
    }
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    let firstInvalidInput = null;
    const errorsList = [];

    // Validate all fields
    fields.forEach(fieldInfo => {
      const isValid = validateField(fieldInfo, true);
      if (!isValid) {
        isFormValid = false;
        const input = document.getElementById(fieldInfo.id);
        if (!firstInvalidInput) {
          firstInvalidInput = input;
        }
        errorsList.push(fieldInfo.errorMsg);
      }
    });

    if (!isFormValid) {
      // Announce failure state
      if (formStatus) {
        formStatus.className = 'form-status error';
        formStatus.innerHTML = `<h3>Submission Failed</h3><p>Please fix the errors marked below.</p>`;
        formStatus.focus();
      }

      // Read errors for screen readers
      if (liveAnnouncer) {
        liveAnnouncer.textContent = `Form submission failed. Please fix the following ${errorsList.length} errors: ${errorsList.join(' ')}`;
      }

      // Direct keyboard focus to the first invalid field
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
    } else {
      // Simulate Successful Submission
      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `<h3>Thank you!</h3><p>Your message has been sent successfully. I will get back to you shortly.</p>`;
        formStatus.focus();
      }

      if (liveAnnouncer) {
        liveAnnouncer.textContent = 'Form submitted successfully! Thank you for your message.';
      }

      // Reset Form fields
      form.reset();
      
      // Clear aria-invalid states
      fields.forEach(fieldInfo => {
        const input = document.getElementById(fieldInfo.id);
        if (input) {
          input.removeAttribute('aria-invalid');
          const errorContainer = document.getElementById(`${fieldInfo.id}-error`);
          if (errorContainer) {
            errorContainer.textContent = '';
            errorContainer.style.display = 'none';
          }
        }
      });
    }
  });
}
