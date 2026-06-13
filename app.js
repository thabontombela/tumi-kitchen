document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     MOBILE NAVIGATION
     ========================================================================== */
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    const isExpanded = nav.classList.contains('active');
    menuToggle.innerHTML = isExpanded ? '&#10005;' : '&#9776;'; // X or Hamburger
  });

  // Close nav on click link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      menuToggle.innerHTML = '&#9776;';
    });
  });

  /* ==========================================================================
     REVEAL ANIMATIONS ON SCROLL
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    for (let i = 0; i < revealElements.length; i++) {
      let windowHeight = window.innerHeight;
      let elementTop = revealElements[i].getBoundingClientRect().top;
      let elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        revealElements[i].classList.add('active');
      }
    }
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial check

  /* ==========================================================================
     TABBED MENU PREVIEW
     ========================================================================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuContents = document.querySelectorAll('.menu-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      menuContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(tabId).classList.add('active');
    });
  });

  /* ==========================================================================
     TESTIMONIALS SLIDER
     ========================================================================== */
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (n) => {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlide - 1);
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetInterval();
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetInterval();
    });
  }

  const startInterval = () => {
    slideInterval = setInterval(nextSlide, 6000);
  };

  const resetInterval = () => {
    clearInterval(slideInterval);
    startInterval();
  };

  if (slides.length > 0) {
    showSlide(0);
    startInterval();
  }

  /* ==========================================================================
     FAQ ACCORDION
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     FLOATING WHATSAPP WIDGET
     ========================================================================== */
  const whatsappWidget = document.getElementById('whatsappWidget');
  const whatsappToggle = document.getElementById('whatsappToggle');

  if (whatsappToggle && whatsappWidget) {
    whatsappToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      whatsappWidget.classList.toggle('active');
    });

    // Close when clicking elsewhere
    document.addEventListener('click', (e) => {
      if (!whatsappWidget.contains(e.target)) {
        whatsappWidget.classList.remove('active');
      }
    });

    // Prevent closing when clicking inside popover
    const popover = whatsappWidget.querySelector('.whatsapp-popover');
    popover.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  /* ==========================================================================
     CATERING PLANNER & QUOTE BUILDER
     ========================================================================== */
  const steps = document.querySelectorAll('.planner-step');
  const progressBars = document.querySelectorAll('.progress-bar');
  const nextStepBtns = document.querySelectorAll('.next-step');
  const prevStepBtns = document.querySelectorAll('.prev-step');
  let activeStepIdx = 0;

  // Form Inputs
  const guestInput = document.getElementById('plannerGuests');
  const guestValDisplay = document.getElementById('guestVal');
  const dateInput = document.getElementById('plannerDate');
  const eventTypeSelect = document.getElementById('plannerEventType');
  const serviceCards = document.querySelectorAll('.option-card');
  const notesTextarea = document.getElementById('plannerNotes');
  
  const clientNameInput = document.getElementById('clientName');
  const clientEmailInput = document.getElementById('clientEmail');
  const clientPhoneInput = document.getElementById('clientPhone');

  // Estimate Displays in Sidebar
  const summaryType = document.getElementById('summaryType');
  const summaryGuests = document.getElementById('summaryGuests');
  const summaryDate = document.getElementById('summaryDate');
  const summaryServices = document.getElementById('summaryServices');
  const estimatePrice = document.getElementById('estimatePrice');

  // Pricing constants per guest (South African Rands R)
  const RATES = {
    breakfast: 150, // Breakfast Setup
    corporate: 210, // Corporate Events
    buffet: 260,    // Holiday Buffet
    variety: 180    // Menu Variety / Custom
  };

  // Sync range input displays
  if (guestInput && guestValDisplay) {
    guestInput.addEventListener('input', () => {
      guestValDisplay.textContent = guestInput.value;
      calculateEstimate();
    });
  }

  // Update change listeners for real-time sidebar summary
  if (eventTypeSelect) {
    eventTypeSelect.addEventListener('change', () => {
      summaryType.textContent = eventTypeSelect.value || 'Select type...';
    });
  }
  if (dateInput) {
    dateInput.addEventListener('input', () => {
      const dateVal = dateInput.value;
      if (dateVal) {
        const d = new Date(dateVal);
        summaryDate.textContent = d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });
      } else {
        summaryDate.textContent = 'Select date...';
      }
    });
  }

  // Checkbox/Card selections
  serviceCards.forEach(card => {
    const input = card.querySelector('input');
    
    card.addEventListener('click', (e) => {
      if (e.target !== input) {
        input.checked = !input.checked;
      }
      
      card.classList.toggle('selected', input.checked);
      calculateEstimate();
      updateSelectedServicesSummary();
    });
  });

  const updateSelectedServicesSummary = () => {
    const selected = [];
    serviceCards.forEach(card => {
      const input = card.querySelector('input');
      if (input.checked) {
        const title = card.querySelector('.option-card-title').textContent.trim();
        selected.push(title);
      }
    });
    
    if (selected.length > 0) {
      summaryServices.textContent = selected.join(', ');
    } else {
      summaryServices.textContent = 'None selected';
    }
  };

  const calculateEstimate = () => {
    let sumRate = 0;
    let selectedCount = 0;

    serviceCards.forEach(card => {
      const input = card.querySelector('input');
      if (input.checked) {
        const serviceKey = input.value;
        if (RATES[serviceKey]) {
          sumRate += RATES[serviceKey];
          selectedCount++;
        }
      }
    });

    const guests = parseInt(guestInput.value) || 0;
    summaryGuests.textContent = `${guests} Guests`;

    // Calculation: if multiple services are requested, we sum the cost per guest.
    // If no service is selected, default to a base variety rate of R150 as placeholder
    let ratePerGuest = sumRate;
    if (selectedCount === 0) {
      ratePerGuest = 0;
    }

    const totalEstimate = ratePerGuest * guests;
    
    if (totalEstimate > 0) {
      // Format to South African Rand (e.g. R 12,500)
      estimatePrice.textContent = `R ${totalEstimate.toLocaleString('en-ZA')}`;
    } else {
      estimatePrice.textContent = 'R 0';
    }
  };

  // Setup initial estimate calculations
  if (guestInput) {
    calculateEstimate();
  }

  // Multi-step Navigation
  const updatePlannerStep = (index) => {
    steps.forEach((step, idx) => {
      step.classList.toggle('active', idx === index);
    });

    progressBars.forEach((bar, idx) => {
      bar.classList.remove('active', 'completed');
      if (idx < index) {
        bar.classList.add('completed');
      } else if (idx === index) {
        bar.classList.add('active');
      }
    });

    activeStepIdx = index;
  };

  // Validate current step inputs
  const validateStep = (index) => {
    if (index === 0) {
      if (!eventTypeSelect.value) {
        alert('Please select an event type.');
        return false;
      }
      if (!dateInput.value) {
        alert('Please select a date for your event.');
        return false;
      }
      // Check if date is in the past
      const selectedDate = new Date(dateInput.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        alert('Please select a current or future date.');
        return false;
      }
    } else if (index === 1) {
      // Check if at least one service card is checked
      let checked = false;
      serviceCards.forEach(card => {
        if (card.querySelector('input').checked) {
          checked = true;
        }
      });
      if (!checked) {
        alert('Please select at least one catering service.');
        return false;
      }
    }
    return true;
  };

  nextStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(activeStepIdx)) {
        updatePlannerStep(activeStepIdx + 1);
      }
    });
  });

  prevStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      updatePlannerStep(activeStepIdx - 1);
    });
  });

  /* ==========================================================================
     WHATSAPP & EMAIL INQUIRY SUBMISSION
     ========================================================================== */
  const quoteForm = document.getElementById('cateringQuoteForm');
  
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Contact Info Validation
      const name = clientNameInput.value.trim();
      const email = clientEmailInput.value.trim();
      const phone = clientPhoneInput.value.trim();

      if (!name || !email || !phone) {
        alert('Please complete all contact information fields.');
        return;
      }

      // Gather Details
      const eventType = eventTypeSelect.options[eventTypeSelect.selectedIndex].text;
      const rawDate = dateInput.value;
      const formattedDate = rawDate ? new Date(rawDate).toLocaleDateString('en-ZA', { 
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' 
      }) : 'N/A';
      const guests = guestInput.value;
      const notes = notesTextarea.value.trim() || 'No special requirements specified.';
      const estTotal = estimatePrice.textContent;

      const selectedServices = [];
      serviceCards.forEach(card => {
        if (card.querySelector('input').checked) {
          selectedServices.push(card.querySelector('.option-card-title').textContent.trim());
        }
      });

      // Construct Message
      const message = 
`🍽️ *NEW CATERING INQUIRY* 🍽️
*Tumi Sweet Touch Catering Services*

*Client Contact:*
• Name: ${name}
• Phone: ${phone}
• Email: ${email}

*Event Details:*
• Type: ${eventType}
• Date: ${formattedDate}
• Guest Count: ${guests} people

*Catering Packages Selected:*
${selectedServices.map(s => `• ${s}`).join('\n')}

*Dietary / Special Requests:*
${notes}

--------------------------------------
*Estimated Starting Quote:* ${estTotal}
*(Note: Estimate is subject to final menu confirmation)*`;

      // Determine which button was clicked
      const submitType = e.submitter ? e.submitter.getAttribute('data-submit-type') : 'whatsapp';

      if (submitType === 'whatsapp') {
        const whatsappNumber = '27747331438'; // +27 74 733 1438
        const encodedText = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');
      } else {
        // Email backup
        const emailTo = 'MABOTESEABI@GMAIL.COM';
        const emailSubject = encodeURIComponent(`Catering Quote Request - ${name} (${formattedDate})`);
        const emailBody = encodeURIComponent(message.replace(/\*/g, '')); // Remove asterisks for clean email layout
        const mailtoUrl = `mailto:${emailTo}?subject=${emailSubject}&body=${emailBody}`;
        window.location.href = mailtoUrl;
      }
    });
  }

  // External "Direct WhatsApp Chat" button setup
  const directWAChatBtns = document.querySelectorAll('.direct-wa-chat');
  directWAChatBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const whatsappNumber = '27747331438';
      const welcomeMsg = encodeURIComponent("Hi Tumi! I'm interested in your catering services and would like to find out more.");
      window.open(`https://wa.me/${whatsappNumber}?text=${welcomeMsg}`, '_blank');
    });
  });
});
