/**
 * ==========================================================================
 * DIGITAL GROWTH - CLIENT-SIDE JAVASCRIPT
 * File: script.js
 * Author: Professional Web Designer & Developer
 * Description: Interactive behaviors including mobile navigation, sticky header,
 *              contact form validation, and service detail modal.
 * ==========================================================================
 */

// Wait until DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. MOBILE NAVIGATION MENU TOGGLE (Hamburger Menu)
     Chhoti screen (mobile/tablet) par menu ko open aur close karne ke liye
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    // Hamburger icon click event
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Menu link click karne par menu automatically band ho jaye
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          navToggle.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }


  /* --------------------------------------------------------------------------
     2. STICKY NAVBAR ON SCROLL
     Jab user scroll karega to navbar me background color aur shadow add hoga
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  /* --------------------------------------------------------------------------
     3. ACTIVE NAVIGATION LINK HIGHLIGHTING
     Jab user kisi section par pahunchega, navbar ka wahi link active dikhega
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveNavLink() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach((currentSection) => {
      const sectionHeight = currentSection.offsetHeight;
      const sectionTop = currentSection.offsetTop;
      const sectionId = currentSection.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (matchingLink) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          navLinks.forEach((link) => link.classList.remove('active'));
          matchingLink.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNavLink);


  /* --------------------------------------------------------------------------
     4. CONTACT FORM VALIDATION & SUBMISSION
     Form submit hone par bina page reload kiye instant success message dikhata hai
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const successAlert = document.getElementById('formSuccessAlert');
  const successAlertTitle = document.getElementById('successAlertTitle');
  const successAlertMsg = document.getElementById('successAlertMsg');
  const btnSubmit = document.getElementById('btnSubmit');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      // Page reload hone se roko
      event.preventDefault();

      // Form field elements
      const nameInput = document.getElementById('userName');
      const emailInput = document.getElementById('userEmail');
      const phoneInput = document.getElementById('userPhone');
      const messageInput = document.getElementById('userMessage');

      let isValid = true;

      // 1. Validate Name (Khali nahi hona chahiye)
      if (!nameInput.value.trim()) {
        showFieldError(nameInput, true);
        isValid = false;
      } else {
        showFieldError(nameInput, false);
      }

      // 2. Validate Email (Valid format hona chahiye)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        showFieldError(emailInput, true);
        isValid = false;
      } else {
        showFieldError(emailInput, false);
      }

      // 3. Validate Phone Number (Kam se kam 10 digits hone chahiye)
      const phoneClean = phoneInput.value.replace(/[^0-9]/g, '');
      if (phoneClean.length < 10) {
        showFieldError(phoneInput, true);
        isValid = false;
      } else {
        showFieldError(phoneInput, false);
      }

      // 4. Validate Message (Khali nahi hona chahiye)
      if (!messageInput.value.trim()) {
        showFieldError(messageInput, true);
        isValid = false;
      } else {
        showFieldError(messageInput, false);
      }

      // Agar sabhi inputs valid hain, tab submit process karein
      if (isValid) {
        const clientName = nameInput.value.trim();

        // Button state update karein
        const originalBtnHTML = btnSubmit.innerHTML;
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = `<span>Sending Message...</span>`;

        // Simulate network API request (800ms)
        setTimeout(() => {
          // Success alert banner update karein aur dikhayein
          successAlertTitle.textContent = `Thank You, ${clientName}!`;
          successAlertMsg.textContent = `Aapka message safaltapoorvak receive ho gaya hai. Hamari digital marketing team aapse 24 ghante ke andar contact karegi.`;
          successAlert.style.display = 'flex';

          // Form fields ko reset karein
          contactForm.reset();

          // Button ko wapas normal karein
          btnSubmit.disabled = false;
          btnSubmit.innerHTML = originalBtnHTML;

          // Alert banner tak smooth scroll karein
          successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 800);
      }
    });

    // Real-time error removal when typing
    ['userName', 'userEmail', 'userPhone', 'userMessage'].forEach((fieldId) => {
      const inputEl = document.getElementById(fieldId);
      if (inputEl) {
        inputEl.addEventListener('input', () => {
          if (inputEl.classList.contains('is-invalid')) {
            showFieldError(inputEl, false);
          }
        });
      }
    });
  }

  // Helper function: Error class toggle karne ke liye
  function showFieldError(inputElement, hasError) {
    if (hasError) {
      inputElement.classList.add('is-invalid');
    } else {
      inputElement.classList.remove('is-invalid');
    }
  }


  /* --------------------------------------------------------------------------
     5. SERVICE DETAIL MODAL ("Learn More" Buttons)
     Services ke detailed information popup ke liye
     -------------------------------------------------------------------------- */
  const serviceModal = document.getElementById('serviceModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalActionBtn = document.getElementById('modalActionBtn');

  // Services data dictionary
  const servicesData = {
    social: {
      title: 'Social Media Marketing & Brand Building',
      desc: 'Hamari social media strategy aapke brand ko Meta (Facebook), Instagram, aur LinkedIn par authority banati hai. Hum sirf likes nahi balki engagement aur direct customer inquiries generate karte hain.',
      points: [
        'Custom Monthly Content Calendar & High-Quality Graphics',
        'Laser-Targeted Ad Campaigns for Meta & Instagram',
        'Lead Generation Ads & Retargeting Setup',
        'Weekly Performance & Growth Analytics Reports'
      ]
    },
    google: {
      title: 'Google Ads (Pay-Per-Click Marketing)',
      desc: 'Jab log Google par aapke business se related products ya services search karte hain, tab aapka business sabse top par dikhta hai. High intent buyers tak turant pahunche.',
      points: [
        'Google Search & High-Intent Keyword Optimization',
        'Google Display & Remarketing Banner Campaigns',
        'Dedicated High-Converting Landing Page Optimization',
        'Maximum Return on Ad Spend (ROAS) Guarantee'
      ]
    },
    seo: {
      title: 'Search Engine Optimization (SEO)',
      desc: 'Google ke Page #1 par organic ranking paayein. SEO se aapko bina paid ads lagaye rozana qualified leads aur website visitors milte rehte hain.',
      points: [
        'In-Depth Technical SEO & Site Speed Audit',
        'High-Value Keyword Research & Competitor Gap Analysis',
        'Google My Business (GMB) Local Ranking',
        'Quality Authority Link Building & Content Optimization'
      ]
    },
    web: {
      title: 'High-Converting Website Design',
      desc: 'Aapki website aapki 24/7 sales representative hoti hai. Hum ultra-fast, modern aur conversion-focused websites banate hain jo visitors ko loyal paying customers me badalti hain.',
      points: [
        '100% Mobile & Tablet Responsive Layouts',
        'Lightning Fast Speed & Core Web Vitals Optimization',
        'Clear Call-to-Action (CTA) Placement for Conversions',
        'Integrated Contact Forms & WhatsApp Chat Support'
      ]
    }
  };

  // Function to open modal
  window.openServiceModal = function (serviceKey) {
    const data = servicesData[serviceKey];
    if (!data || !serviceModal) return;

    modalTitle.textContent = data.title;

    // Build modal body HTML
    let pointsHtml = data.points.map((pt) => `<li>${pt}</li>`).join('');
    modalBody.innerHTML = `
      <p>${data.desc}</p>
      <div class="modal-features-list">
        <ul>${pointsHtml}</ul>
      </div>
    `;

    serviceModal.classList.add('active');
    serviceModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop background scroll
  };

  // Function to close modal
  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.remove('active');
    serviceModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore background scroll
  }

  // Close button click
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeServiceModal);
  }

  // Close when clicking modal backdrop outside dialog
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        closeServiceModal();
      }
    });
  }

  // Close modal when action button is clicked
  if (modalActionBtn) {
    modalActionBtn.addEventListener('click', closeServiceModal);
  }

  // Close modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && serviceModal && serviceModal.classList.contains('active')) {
      closeServiceModal();
    }
  });

});
