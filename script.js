/**
 * ==========================================================================
 * DIGITAL GROWTH - CLIENT-SIDE ENGINE
 * File: script.js
 * Standard: ACTDF Framework Production Grade
 * Features: Mobile Drawer, Dropdown Navigation, FAQ Accordions,
 *           Blog Filter, Form Validation & CRO Handling.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. NAVIGATION: MOBILE MENU & DROPDOWN ACCORDION
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-link-dropdown)');
  const dropdownTrigger = document.querySelector('.nav-link-dropdown');
  const dropdownParent = dropdownTrigger ? dropdownTrigger.closest('.nav-item') : null;

  // Toggle mobile navigation drawer
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when clicking standard links
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768 && navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          navToggle.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Mobile Services Dropdown toggle
  if (dropdownTrigger && dropdownParent) {
    dropdownTrigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdownParent.classList.toggle('dropdown-open');
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. STICKY NAVBAR ELEVATION ON SCROLL
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. ACTIVE NAVIGATION LINK STATE
     -------------------------------------------------------------------------- */
  const currentPath = window.location.pathname.toLowerCase();
  const allNavLinks = document.querySelectorAll('.nav-link, .dropdown-link');

  allNavLinks.forEach((link) => {
    const linkHref = link.getAttribute('href');
    if (!linkHref) return;

    const cleanHref = linkHref.toLowerCase();
    // Match current page
    if (
      (cleanHref === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('index.html'))) ||
      (currentPath.includes(cleanHref) && cleanHref !== 'index.html' && cleanHref !== '#')
    ) {
      link.classList.add('active');
      const parentDropdown = link.closest('.nav-dropdown');
      if (parentDropdown && dropdownTrigger) {
        dropdownTrigger.classList.add('active');
      }
    }
  });

  /* --------------------------------------------------------------------------
     4. FAQ ACCORDION EXPANSION
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    if (trigger && content) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Close all siblings for cleaner UX
        faqItems.forEach((sibling) => {
          if (sibling !== item) {
            sibling.classList.remove('active');
            const sibContent = sibling.querySelector('.faq-content');
            if (sibContent) sibContent.style.maxHeight = null;
          }
        });

        // Toggle current item
        if (isOpen) {
          item.classList.remove('active');
          content.style.maxHeight = null;
        } else {
          item.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    }
  });

  /* --------------------------------------------------------------------------
     5. BLOG CATEGORY FILTERING
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.blog-filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  if (filterButtons.length > 0 && blogCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedFilter = btn.getAttribute('data-filter');

        blogCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (selectedFilter === 'all' || cardCategory === selectedFilter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. STRATEGY CALL / CONTACT FORM VALIDATION & CRO LOGIC
     -------------------------------------------------------------------------- */
  const strategyForm = document.getElementById('strategyCallForm');
  const formSuccess = document.getElementById('strategyFormSuccess');
  const successNameGreeting = document.getElementById('successClientName');

  if (strategyForm) {
    strategyForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Inputs
      const name = document.getElementById('clientName');
      const businessName = document.getElementById('businessName');
      const email = document.getElementById('clientEmail');
      const phone = document.getElementById('clientPhone');
      const service = document.getElementById('serviceRequired');
      const budget = document.getElementById('budgetRange');
      const message = document.getElementById('projectMessage');

      // Helper function for error styling
      function validateInput(input, condition) {
        if (!condition) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
        }
      }

      // 1. Name Check
      if (name) validateInput(name, name.value.trim().length >= 2);

      // 2. Business Name Check
      if (businessName) validateInput(businessName, businessName.value.trim().length >= 2);

      // 3. Email Check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email) validateInput(email, emailRegex.test(email.value.trim()));

      // 4. Phone Check (Minimum 10 digits)
      if (phone) {
        const cleanPhone = phone.value.replace(/\D/g, '');
        validateInput(phone, cleanPhone.length >= 10);
      }

      // 5. Service Selection
      if (service) validateInput(service, service.value !== '');

      // 6. Budget Range Selection
      if (budget) validateInput(budget, budget.value !== '');

      // 7. Message Check
      if (message) validateInput(message, message.value.trim().length >= 10);

      // Process submission if valid
      if (isValid) {
        const submitBtn = strategyForm.querySelector('button[type="submit"]');
        const originalBtnContent = submitBtn ? submitBtn.innerHTML : 'Submit';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span>Processing Request...</span>`;
        }

        // Simulate secure API transmission
        setTimeout(() => {
          if (formSuccess) {
            if (successNameGreeting && name) {
              successNameGreeting.textContent = name.value.trim();
            }
            formSuccess.style.display = 'flex';
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }

          strategyForm.reset();

          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
          }
        }, 750);
      }
    });

    // Remove invalid style on input
    strategyForm.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.classList.contains('is-invalid')) {
          el.classList.remove('is-invalid');
        }
      });
    });
  }

});
