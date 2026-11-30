/**
 * ==========================================================================
 * DIGI SURU - CLIENT-SIDE ENGINE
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
     5. BLOG ENGINE: DYNAMIC BLOG RENDERING & CATEGORY FILTERING
     -------------------------------------------------------------------------- */
  const blogGrid = document.querySelector('.blog-grid');
  const filterButtons = document.querySelectorAll('.blog-filter-btn');

  function renderDynamicBlogs() {
    try {
      const stored = localStorage.getItem('digiSuruBlogs');
      if (stored && blogGrid) {
        let blogs = JSON.parse(stored);
        if (Array.isArray(blogs) && blogs.length > 0) {
          if (!blogs.some(b => b.linkUrl === 'digital-marketing-guide.html' || b.id === 'blog_guide_dm')) {
            blogs.unshift({
              id: 'blog_guide_dm',
              title: 'Digital Marketing: A Complete Guide to Online Growth, Strategies, Tools and Careers',
              category: 'content',
              readTime: '12 min read',
              date: 'November 2026',
              author: 'By Digi Suru Editorial & Strategy Team',
              linkUrl: 'digital-marketing-guide.html',
              linkText: 'Read Complete Guide →',
              status: 'published',
              excerpt: 'Master SEO, Content Marketing, Social Media, Paid Ads, and Email Automation with practical 7-step lead growth blueprints, real coaching institute case study, career path insights, and FAQ handbook.'
            });
            try { localStorage.setItem('digiSuruBlogs', JSON.stringify(blogs)); } catch(e){}
          }
          const catMap = {
            'seo': 'SEO',
            'google-ads': 'Google Ads',
            'social': 'Social Media',
            'cro': 'Website Growth',
            'lead-gen': 'Lead Generation',
            'content': 'Content Marketing'
          };

          blogGrid.innerHTML = blogs.map((b) => {
            const catLabel = catMap[b.category] || b.category || 'Growth';
            const linkUrl = b.linkUrl || 'services.html';
            const linkText = b.linkText || 'Read Strategy Guide →';

            return `
              <article class="blog-card" data-category="${b.category || 'all'}" style="display: flex; flex-direction: column;">
                <div class="blog-card-meta">
                  <span class="blog-category-tag">${catLabel}</span>
                  <span>• ${b.readTime || '6 min read'}</span>
                  <span>• ${b.date || 'Recent'}</span>
                </div>
                <h3>${b.title}</h3>
                <p>${b.excerpt || ''}</p>
                <div style="font-size:0.84rem; color:var(--text-dark); font-weight:700; margin-top:auto; padding-top:1rem; border-top:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center;">
                  <span>${b.author || 'By Digi Suru Strategist'}</span>
                  <a href="${linkUrl}" style="color:var(--cyan-600); font-weight:800; text-decoration:none;">${linkText}</a>
                </div>
              </article>
            `;
          }).join('');
        }
      }
    } catch (err) {
      console.error('Error rendering dynamic blogs:', err);
    }
  }

  renderDynamicBlogs();

  if (filterButtons.length > 0) {
    const bindFilterClick = () => {
      const currentCards = document.querySelectorAll('.blog-card');
      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterButtons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');

          const selectedFilter = btn.getAttribute('data-filter');

          currentCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');
            if (selectedFilter === 'all' || cardCategory === selectedFilter) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });
    };
    bindFilterClick();
  }

  /* --------------------------------------------------------------------------
     6. STRATEGY CALL / CONTACT FORM VALIDATION & CRO LOGIC
     -------------------------------------------------------------------------- */
  const WHATSAPP_PHONE = '919876543210';

  function saveLeadLocally(lead) {
    try {
      if (!lead.id) {
        lead.id = 'lead_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
      }
      const existing = JSON.parse(localStorage.getItem('digiSuruLeads') || '[]');
      existing.unshift(lead); // Prepend so newest appears first
      localStorage.setItem('digiSuruLeads', JSON.stringify(existing));
    } catch (err) {
      console.error('Local lead storage error:', err);
    }
  }

  function constructWhatsAppUrl(lead) {
    const text = `🔥 *New Website Inquiry (Digi Suru)*\n\n` +
      `👤 *Name:* ${lead.name}\n` +
      `📱 *Phone:* ${lead.phone}\n` +
      `✉️ *Email:* ${lead.email}\n` +
      `🎯 *Service:* ${lead.service}\n` +
      (lead.businessName ? `🏢 *Company:* ${lead.businessName}\n` : '') +
      (lead.goal ? `🌐 *Website/Brand:* ${lead.goal}\n` : '') +
      (lead.budget ? `💰 *Budget:* ${lead.budget}\n` : '') +
      `💬 *Message:* ${lead.message}\n` +
      `🕒 *Submitted:* ${lead.submittedAt}`;
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  }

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
      const website = document.getElementById('websiteUrl');
      const businessGoal = document.getElementById('businessGoal');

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

        // Save Lead to Owner Inquiries Hub
        const strategyLead = {
          id: 'lead_' + Date.now(),
          source: 'Contact Page (Strategy Call)',
          name: name ? name.value.trim() : '',
          businessName: businessName ? businessName.value.trim() : '',
          email: email ? email.value.trim() : '',
          phone: phone ? phone.value.trim() : '',
          website: website ? website.value.trim() : '',
          service: service && service.selectedIndex >= 0 ? service.options[service.selectedIndex].text : '',
          goal: businessGoal && businessGoal.selectedIndex >= 0 ? businessGoal.options[businessGoal.selectedIndex].text : '',
          budget: budget && budget.selectedIndex >= 0 ? budget.options[budget.selectedIndex].text : '',
          message: message ? message.value.trim() : '',
          submittedAt: new Date().toLocaleString()
        };
        saveLeadLocally(strategyLead);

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

  /* --------------------------------------------------------------------------
     7. LANDING PAGE QUICK INQUIRY FORM & WHATSAPP FORWARDING
     -------------------------------------------------------------------------- */
  const quickForm = document.getElementById('landingQuickForm');
  const quickFormSuccess = document.getElementById('landingFormSuccess');
  const quickClientName = document.getElementById('landingClientName');
  const quickWhatsAppBtn = document.getElementById('quickWhatsAppSubmitBtn');
  const quickSuccessWhatsAppBtn = document.getElementById('landingSuccessWhatsAppBtn');

  if (quickForm) {
    function validateQuickField(input, condition) {
      if (!condition) {
        input.classList.add('is-invalid');
        return false;
      } else {
        input.classList.remove('is-invalid');
        return true;
      }
    }

    function getQuickFormData() {
      const name = document.getElementById('quickName');
      const phone = document.getElementById('quickPhone');
      const email = document.getElementById('quickEmail');
      const service = document.getElementById('quickService');
      const goal = document.getElementById('quickGoal');
      const message = document.getElementById('quickMessage');

      let valid = true;
      if (name) valid = validateQuickField(name, name.value.trim().length >= 2) && valid;
      if (phone) {
        const cleanPhone = phone.value.replace(/\D/g, '');
        valid = validateQuickField(phone, cleanPhone.length >= 10) && valid;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email) valid = validateQuickField(email, emailRegex.test(email.value.trim())) && valid;
      if (service) valid = validateQuickField(service, service.value !== '') && valid;
      if (message) valid = validateQuickField(message, message.value.trim().length >= 5) && valid;

      return {
        isValid: valid,
        data: {
          id: 'lead_' + Date.now(),
          source: 'Landing Page (Quick Inquiry)',
          name: name ? name.value.trim() : '',
          phone: phone ? phone.value.trim() : '',
          email: email ? email.value.trim() : '',
          service: service && service.selectedIndex >= 0 ? service.options[service.selectedIndex].text : (service ? service.value : ''),
          goal: goal ? goal.value.trim() : '',
          message: message ? message.value.trim() : '',
          submittedAt: new Date().toLocaleString()
        }
      };
    }

    // Standard Submit Callback Button
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const check = getQuickFormData();
      if (!check.isValid) return;

      const submitBtn = document.getElementById('quickSubmitBtn');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting Inquiry...</span>';
      }

      setTimeout(() => {
        saveLeadLocally(check.data);

        if (quickClientName) {
          quickClientName.textContent = check.data.name;
        }
        if (quickSuccessWhatsAppBtn) {
          quickSuccessWhatsAppBtn.href = constructWhatsAppUrl(check.data);
        }
        if (quickFormSuccess) {
          quickFormSuccess.style.display = 'flex';
          quickFormSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        quickForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }, 500);
    });

    // Direct WhatsApp Submit Button
    if (quickWhatsAppBtn) {
      quickWhatsAppBtn.addEventListener('click', () => {
        const check = getQuickFormData();
        if (!check.isValid) return;

        saveLeadLocally(check.data);
        const waUrl = constructWhatsAppUrl(check.data);
        window.open(waUrl, '_blank');

        if (quickClientName) {
          quickClientName.textContent = check.data.name;
        }
        if (quickSuccessWhatsAppBtn) {
          quickSuccessWhatsAppBtn.href = waUrl;
        }
        if (quickFormSuccess) {
          quickFormSuccess.style.display = 'flex';
          quickFormSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        quickForm.reset();
      });
    }

    // Input error reset
    quickForm.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.classList.contains('is-invalid')) {
          el.classList.remove('is-invalid');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. SEO PANEL DYNAMIC META TAG APPLIER (Safe Override)
     -------------------------------------------------------------------------- */
  try {
    const seoConfigRaw = localStorage.getItem('digiSuruSeoConfig');
    if (seoConfigRaw) {
      const seoMap = JSON.parse(seoConfigRaw);
      const pathNorm = window.location.pathname.replace(/\\/g, '/').toLowerCase();
      let matchedKey = null;

      Object.keys(seoMap).forEach((key) => {
        const lowerKey = key.toLowerCase();
        if (
          pathNorm.endsWith('/' + lowerKey) ||
          (lowerKey === 'index.html' && (pathNorm === '/' || pathNorm.endsWith('/digital-growth/')))
        ) {
          matchedKey = key;
        }
      });

      if (matchedKey && seoMap[matchedKey]) {
        const cfg = seoMap[matchedKey];
        if (cfg.title) document.title = cfg.title;

        const upsertMeta = (name, content, isProp) => {
          if (!content) return;
          const attr = isProp ? 'property' : 'name';
          let el = document.querySelector(`meta[${attr}="${name}"]`);
          if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, name);
            document.head.appendChild(el);
          }
          el.setAttribute('content', content);
        };

        upsertMeta('description', cfg.description, false);
        const allKw = [cfg.focusKeyword, cfg.secondaryKeywords].filter(Boolean).join(', ');
        upsertMeta('keywords', allKw, false);
        upsertMeta('robots', cfg.robots, false);
        upsertMeta('og:title', cfg.title, true);
        upsertMeta('og:description', cfg.description, true);

        if (cfg.canonical) {
          let linkEl = document.querySelector('link[rel="canonical"]');
          if (!linkEl) {
            linkEl = document.createElement('link');
            linkEl.setAttribute('rel', 'canonical');
            document.head.appendChild(linkEl);
          }
          linkEl.setAttribute('href', cfg.canonical);
        }
      }
    }
  } catch (err) {
    console.error('SEO config apply skipped:', err);
  }

});
