/**
 * Pentacloud Consulting Landing Page Interactions
 * Plain vanilla JS: accessible accordion, shared form validation,
 * native dialog modals, checklist download, and smart mobile sticky CTA.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Smooth Scroll to Consultation Form
     -------------------------------------------------------------------------- */
  function initFormScrollLinks() {
    const links = document.querySelectorAll('.js-scroll-to-form');
    const heroFormSection = document.getElementById('hero-consultation');
    const heroNameInput = document.getElementById('hero-name');

    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        if (!heroFormSection) return;
        event.preventDefault();

        heroFormSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });

        // Delay focus slightly so smooth scroll isn't interrupted
        window.setTimeout(() => {
          if (heroNameInput) {
            heroNameInput.focus({ preventScroll: true });
          }
        }, prefersReducedMotion ? 0 : 350);
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. Accessible FAQ Accordion (Mouse + Keyboard Arrow/Home/End Navigation)
     -------------------------------------------------------------------------- */
  function initFaqAccordion() {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    const triggers = Array.from(accordion.querySelectorAll('.faq-trigger'));

    function setExpanded(trigger, expand) {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute('aria-expanded', String(expand));
      if (panel) {
        panel.hidden = !expand;
      }
    }

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        // Close sibling items to keep scanning clean and focused
        triggers.forEach((other) => setExpanded(other, false));
        setExpanded(trigger, !isExpanded);
      });

      trigger.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowDown') nextIndex = (index + 1) % triggers.length;
        else if (event.key === 'ArrowUp') nextIndex = (index - 1 + triggers.length) % triggers.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = triggers.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          triggers[nextIndex].focus();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Shared Inline Form Validation & Submission Handler
     -------------------------------------------------------------------------- */
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(field) {
    const value = field.value.trim();
    const errorId = field.getAttribute('aria-describedby');
    const errorEl = errorId ? document.getElementById(errorId) : null;
    let errorMessage = '';

    if (field.hasAttribute('required') && !value) {
      errorMessage = 'This field is required.';
    } else if (field.type === 'email' && value && !EMAIL_REGEX.test(value)) {
      errorMessage = 'Please enter a valid work email address.';
    } else if (field.type === 'tel' && value) {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 7) {
        errorMessage = 'Please enter a valid phone or WhatsApp number.';
      }
    }

    if (errorEl) {
      errorEl.textContent = errorMessage;
    }
    field.setAttribute('aria-invalid', errorMessage ? 'true' : 'false');

    return !errorMessage;
  }

  function initValidatedForm(formElement, onValidSubmit) {
    if (!formElement) return;

    const validatedFields = Array.from(
      formElement.querySelectorAll('input[required], select[required]')
    );

    validatedFields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
      field.addEventListener('change', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    formElement.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      validatedFields.forEach((field) => {
        const isValid = validateField(field);
        if (!isValid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      onValidSubmit(formElement);
    });
  }

  function handleConsultationSuccess(formElement) {
    const nameField = formElement.querySelector('input[name="name"]');
    const successBanner = formElement.querySelector('.form-success');
    const nameTarget = formElement.querySelector('.js-submitted-name');
    const submitBtn = formElement.querySelector('button[type="submit"]');

    if (nameTarget && nameField) {
      const firstName = nameField.value.trim().split(/\s+/)[0];
      nameTarget.textContent = firstName || 'there';
    }

    if (successBanner) {
      successBanner.hidden = false;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Request sent';
    }
  }

  function downloadReadinessChecklist() {
    const checklistText = [
      'PENTACLOUD CONSULTING — CRM READINESS CHECKLIST (UAE & QATAR EDITION)',
      'Need a guided review? Call +971 545 132 807 | Offices: Dubai, Doha, Bangalore',
      '========================================================================',
      '',
      '1. LEAD CAPTURE & ROUTING',
      '[ ] List all enquiry channels (Website, Meta Lead Ads, WhatsApp, Email, Walk-ins).',
      '[ ] Define lead response SLA (target: under 15 minutes for inbound enquiries).',
      '[ ] Map ownership rules by territory (UAE, Qatar, Emirates/Doha segments).',
      '',
      '2. PIPELINE & FORECASTING',
      '[ ] Standardize 5-7 clear deal stages with exit criteria for every rep.',
      '[ ] Identify mandatory fields required before moving a deal to Proposal/Quote.',
      '[ ] Define weekly revenue & conversion KPIs for leadership dashboards.',
      '',
      '3. DATA MIGRATION READINESS',
      '[ ] Audit active spreadsheets, Zoho, or legacy CRM exports for duplicates.',
      '[ ] Standardize phone country codes (+971 / +974) and company naming.',
      '[ ] Decide historical cutoff (e.g., migrate all active accounts + 24 months deals).',
      '',
      '4. INTEGRATIONS & AUTOMATION',
      '[ ] Confirm accounting sync requirements (e.g., Xero invoices & customer sync).',
      '[ ] List approval workflows (discounts, credit terms, contract sign-off).',
      '[ ] Identify repetitive rep tasks suited for Salesforce Flow or Agentforce.',
      '',
      '5. ADOPTION & POST-LAUNCH GOVERNANCE',
      '[ ] Appoint 1 internal sales champion and 1 IT/ops owner.',
      '[ ] Plan role-based hands-on training before cutover week.',
      '[ ] Secure ongoing admin support so reports & rules evolve with your team.',
    ].join('\n');

    const blob = new Blob([checklistText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Pentacloud-CRM-Readiness-Checklist-UAE-Qatar.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* --------------------------------------------------------------------------
     4. Native <dialog> Modals (Checklist, Privacy Policy, Terms)
     -------------------------------------------------------------------------- */
  function initModals() {
    const checklistModal = document.getElementById('checklist-modal');

    document.querySelectorAll('.js-open-checklist').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (checklistModal && typeof checklistModal.showModal === 'function') {
          checklistModal.showModal();
        }
      });
    });

    document.querySelectorAll('[data-legal-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-legal-modal');
        const modal = modalId ? document.getElementById(modalId) : null;
        if (modal && typeof modal.showModal === 'function') {
          modal.showModal();
        }
      });
    });

    document.querySelectorAll('.modal').forEach((modal) => {
      // Close on explicit close buttons (including inside modal links)
      modal.querySelectorAll('[data-close-modal]').forEach((closeBtn) => {
        closeBtn.addEventListener('click', () => modal.close());
      });

      // Close when clicking the backdrop outside .modal-inner
      modal.addEventListener('click', (event) => {
        if (event.target === modal) {
          modal.close();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Smart Sticky Mobile CTA Visibility
     Hides the bottom bar when either consultation form is visible on screen
     so it never covers inputs or submit buttons.
     -------------------------------------------------------------------------- */
  function initStickyMobileCta() {
    const stickyBar = document.getElementById('mobile-sticky-cta');
    const forms = [
      document.getElementById('hero-lead-form'),
      document.getElementById('footer-lead-form'),
    ].filter(Boolean);

    if (!stickyBar || forms.length === 0 || !('IntersectionObserver' in window)) return;

    const visibleForms = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleForms.add(entry.target);
          } else {
            visibleForms.delete(entry.target);
          }
        });
        stickyBar.classList.toggle('is-hidden', visibleForms.size > 0);
      },
      { threshold: 0.15 }
    );

    forms.forEach((form) => observer.observe(form));
  }

  /* --------------------------------------------------------------------------
     Initialize Everything on DOMContentLoaded
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initFormScrollLinks();
    initFaqAccordion();
    initModals();
    initStickyMobileCta();

    initValidatedForm(
      document.getElementById('hero-lead-form'),
      handleConsultationSuccess
    );
    initValidatedForm(
      document.getElementById('footer-lead-form'),
      handleConsultationSuccess
    );
    initValidatedForm(
      document.getElementById('checklist-form'),
      (form) => {
        downloadReadinessChecklist();
        const successEl = document.getElementById('checklist-success');
        const submitBtn = form.querySelector('button[type="submit"]');
        if (successEl) successEl.hidden = false;
        if (submitBtn) submitBtn.textContent = 'Download again';
      }
    );
  });
})();
