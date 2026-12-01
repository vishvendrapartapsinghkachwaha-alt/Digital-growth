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

  function escapeBlogHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderBlogMarkdown(md) {
    if (!md) return '<p>Full article content coming soon.</p>';
    const safe = escapeBlogHtml(md);
    const lines = safe.split(/\r?\n/);
    let html = '';
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      if (line.startsWith('### ')) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<h3 style="color:#0f172a;font-size:1.22rem;font-weight:700;margin:1.35rem 0 0.6rem;">${formatInlineMd(line.slice(4))}</h3>`;
      } else if (line.startsWith('## ')) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<h2 style="color:#0a192f;font-size:1.45rem;font-weight:800;margin:1.7rem 0 0.75rem;border-bottom:1px solid #e2e8f0;padding-bottom:0.4rem;">${formatInlineMd(line.slice(3))}</h2>`;
      } else if (line.startsWith('&gt; ')) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<blockquote style="border-left:4px solid #0ea5e9;background:#f0f9ff;color:#0c4a6e;padding:0.9rem 1.2rem;border-radius:0 8px 8px 0;margin:1.1rem 0;font-weight:500;">${formatInlineMd(line.slice(5))}</blockquote>`;
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) { html += '<ul style="margin:0.8rem 0 1.2rem 1.4rem;color:#334155;line-height:1.7;">'; inList = true; }
        html += `<li style="margin-bottom:0.4rem;">${formatInlineMd(line.slice(2))}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p style="color:#334155;line-height:1.75;margin-bottom:1rem;font-size:1rem;">${formatInlineMd(line)}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html;
  }

  function formatInlineMd(txt) {
    return txt
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#0f172a;">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:700;text-decoration:underline;">$1</a>');
  }

  function ensureBlogReaderModal() {
    let modal = document.getElementById('blogArticleModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'blogArticleModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(4,8,20,0.82);backdrop-filter:blur(6px);z-index:9999;align-items:center;justify-content:center;padding:1.25rem;';
    modal.innerHTML = `
      <div style="background:#ffffff;border-radius:16px;width:100%;max-width:820px;max-height:88vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 25px 60px rgba(0,0,0,0.45);border:1px solid #e2e8f0;">
        <div style="padding:1rem 1.5rem;background:#0a192f;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:1rem;">
          <span id="blogModalMeta" style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#38bdf8;">Article</span>
          <button type="button" onclick="window.closeBlogArticleModal()" style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.25);color:#fff;border-radius:8px;padding:0.4rem 0.85rem;font-weight:700;cursor:pointer;">✕ Close</button>
        </div>
        <div id="blogModalBody" style="padding:2rem 2rem 2.25rem;overflow-y:auto;color:#1e293b;"></div>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeBlogArticleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.style.display === 'flex') window.closeBlogArticleModal();
    });
    document.body.appendChild(modal);
    return modal;
  }

  window.openBlogArticleModal = function(articleId) {
    try {
      const stored = localStorage.getItem('digiSuruBlogs');
      if (!stored) return;
      const blogs = JSON.parse(stored);
      const b = Array.isArray(blogs) ? blogs.find(item => item.id === articleId) : null;
      if (!b) return;

      const catMap = {
        'seo': 'SEO',
        'google-ads': 'Google Ads',
        'social': 'Social Media',
        'cro': 'Website Growth',
        'lead-gen': 'Lead Generation',
        'content': 'Content Marketing'
      };
      const catLabel = catMap[b.category] || b.category || 'Growth';
      const modal = ensureBlogReaderModal();

      document.getElementById('blogModalMeta').textContent = `${catLabel} • ${b.readTime || '6 min read'}`;
      document.getElementById('blogModalBody').innerHTML = `
        <h1 style="font-size:1.85rem;color:#0a192f;font-weight:800;line-height:1.28;margin:0 0 0.75rem;">${escapeBlogHtml(b.title)}</h1>
        <div style="font-size:0.85rem;color:#64748b;padding-bottom:1rem;border-bottom:1px solid #e2e8f0;margin-bottom:1.35rem;font-weight:600;">
          ${escapeBlogHtml(b.author || 'By Digi Suru Strategist')} • ${escapeBlogHtml(b.date || 'Recent')}
        </div>
        ${b.excerpt ? `<p style="font-size:1.05rem;font-weight:600;color:#0f172a;background:#f8fafc;border-left:4px solid #0ea5e9;padding:0.95rem 1.2rem;border-radius:0 8px 8px 0;margin-bottom:1.5rem;line-height:1.6;">${escapeBlogHtml(b.excerpt)}</p>` : ''}
        <div>${renderBlogMarkdown(b.content || '')}</div>
        <div style="margin-top:2rem;padding-top:1.25rem;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
          <a href="contact.html" class="btn btn-primary btn-sm">Get a Free Strategy Call →</a>
          <button type="button" onclick="window.closeBlogArticleModal()" class="btn btn-outline-dark btn-sm" style="border:1px solid #cbd5e1;color:#334155;">Back to All Articles</button>
        </div>
      `;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    } catch (err) {
      console.error('Error opening article modal:', err);
    }
  };

  window.closeBlogArticleModal = function() {
    const modal = document.getElementById('blogArticleModal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
  };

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

          const publishedBlogs = blogs.filter(b => b.status !== 'draft');
          if (publishedBlogs.length === 0) return;

          const catMap = {
            'seo': 'SEO',
            'google-ads': 'Google Ads',
            'social': 'Social Media',
            'cro': 'Website Growth',
            'lead-gen': 'Lead Generation',
            'content': 'Content Marketing'
          };

          blogGrid.innerHTML = publishedBlogs.map((b) => {
            const catLabel = catMap[b.category] || b.category || 'Growth';
            const linkUrl = b.linkUrl || '#read-article';
            const linkText = escapeBlogHtml(b.linkText || 'Read Strategy Guide →');
            const isReaderModal = linkUrl === '#read-article' || linkUrl === '#read';

            if (b.id === 'blog_guide_dm' || linkUrl === 'digital-marketing-guide.html') {
              return `
                <article class="blog-card" data-category="${escapeBlogHtml(b.category || 'content')}" style="display: flex; flex-direction: column; grid-column: 1 / -1; border: 2px solid var(--cyan-500); background: linear-gradient(135deg, rgba(255,255,255,0.98), rgba(240,249,255,0.98)); position: relative; box-shadow: 0 10px 25px -5px rgba(14,165,233,0.15);">
                  <div style="position: absolute; top: -12px; right: 24px; background: linear-gradient(135deg, #0284c7, #0ea5e9); color: #fff; font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 14px; border-radius: 9999px; box-shadow: 0 4px 10px rgba(2,132,199,0.3);">Featured Master Guide</div>
                  <div class="blog-card-meta">
                    <span class="blog-category-tag" style="background: rgba(14,165,233,0.15); color: #0284c7; font-weight: 700;">Complete Guide</span>
                    <span>• ${escapeBlogHtml(b.readTime || '12 min read')}</span>
                    <span>• ${escapeBlogHtml(b.date || 'November 2026')}</span>
                    <span style="color: #10b981; font-weight: 700;">★ 13 Core Chapters</span>
                  </div>
                  <h2 style="font-size: 1.45rem; font-weight: 800; color: var(--navy-900); margin: 0.5rem 0 0.8rem; line-height: 1.35;">
                    <a href="digital-marketing-guide.html" style="color: inherit; text-decoration: none;">${escapeBlogHtml(b.title)}</a>
                  </h2>
                  <p style="color: var(--text-dark-muted); font-size: 0.96rem; line-height: 1.6; margin-bottom: 1.2rem;">${escapeBlogHtml(b.excerpt || '')}</p>
                  <div style="font-size:0.84rem; color:var(--text-dark); font-weight:700; margin-top:auto; padding-top:1rem; border-top:1px solid rgba(14,165,233,0.2); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
                    <span>${escapeBlogHtml(b.author || 'By Digi Suru Editorial & Strategy Team')}</span>
                    <a href="digital-marketing-guide.html" style="color:var(--cyan-600); font-weight:800; text-decoration:none;">${linkText}</a>
                  </div>
                </article>
              `;
            }

            const actionControl = isReaderModal
              ? `<button type="button" onclick="window.openBlogArticleModal('${escapeBlogHtml(b.id)}')" style="background:none;border:none;padding:0;color:var(--cyan-600);font-weight:800;font-size:0.84rem;cursor:pointer;font-family:inherit;">${linkText}</button>`
              : `<a href="${escapeBlogHtml(linkUrl)}" style="color:var(--cyan-600); font-weight:800; text-decoration:none;">${linkText}</a>`;

            return `
              <article class="blog-card" data-category="${escapeBlogHtml(b.category || 'all')}" style="display: flex; flex-direction: column;">
                <div class="blog-card-meta">
                  <span class="blog-category-tag">${escapeBlogHtml(catLabel)}</span>
                  <span>• ${escapeBlogHtml(b.readTime || '6 min read')}</span>
                  <span>• ${escapeBlogHtml(b.date || 'Recent')}</span>
                </div>
                <h3>${isReaderModal ? `<a href="#read-article" onclick="event.preventDefault();window.openBlogArticleModal('${escapeBlogHtml(b.id)}')" style="color:inherit;text-decoration:none;">${escapeBlogHtml(b.title)}</a>` : escapeBlogHtml(b.title)}</h3>
                <p>${escapeBlogHtml(b.excerpt || '')}</p>
                <div style="font-size:0.84rem; color:var(--text-dark); font-weight:700; margin-top:auto; padding-top:1rem; border-top:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <span>${escapeBlogHtml(b.author || 'By Digi Suru Strategist')}</span>
                  ${actionControl}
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
