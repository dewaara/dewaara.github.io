document.addEventListener('DOMContentLoaded', () => {
// Theme Switcher Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
themeToggle.addEventListener('click', () => {
const sun = themeToggle.querySelector('.fa-sun');
const moon = themeToggle.querySelector('.fa-moon');
sun.classList.toggle('active');
moon.classList.toggle('active');
document.body.classList.toggle('dark-theme');
});
}
// Watch Demo Trigger
const currentTime =0;
const playDemoBtn = document.getElementById('playDemoBtn');
const videoModal = document.getElementById('videoModal');
const closeVideoBtn = document.getElementById('closeVideoBtn');
const demoDemo = document.getElementById('demoVideo');

function openVideoModal() {
    if (videoModal){
        videoModal.classList.add('is-open');
        videoModal.style.display = "flex";
        if(demoDemo){
            demoDemo.currentTime = 0;
            demoDemo.play().catch(error => {
                console.error("Video playback failed:",error);
            });
        }
    }
}

function closeVideo(){
    if(videoModal){
        videoModal.classList.remove('is-open');
        videoModal.style.display = "none";
    }
    if(demoDemo){
        demoDemo.pause();
        demoDemo.currentTime = 0;
    }
}

if(playDemoBtn){
    playDemoBtn.addEventListener('click', openVideoModal);
}

if(closeVideoBtn){
    closeVideoBtn.addEventListener('click', closeVideo);
}
if(videoModal){
    videoModal.addEventListener('click',(event) => {
        if (event.target === videoModal){
            closeVideo();
        }
    });
}

document.addEventListener("keydown",(event) => {
    if(event.key === "Escape" && videoModal && videoModal.style.display === "flex"){
        closeVideo();
    }
});

const floatPlayDemoBtn = document.getElementById('floatPlayDemoBtn');
if(floatPlayDemoBtn){
    floatPlayDemoBtn.addEventListener('click', openVideoModal);
}


// Scroll to Top
const scrollToTopBtn = document.getElementById('scrollToTop');
if (scrollToTopBtn) {
scrollToTopBtn.addEventListener('click', () => {
window.scrollTo({
top: 0,
behavior: 'smooth'
});
});
}
// Scroll to Bottom
const scrollToBottomBtn = document.getElementById('scrollToBottom');
if (scrollToBottomBtn) {
scrollToBottomBtn.addEventListener('click', () => {
window.scrollTo({
top: document.body.scrollHeight,
behavior: 'smooth'
});
});
}
// Scroll Down Incremental
const scrollDownBtn = document.getElementById('scrollDownBtn');
if (scrollDownBtn) {
scrollDownBtn.addEventListener('click', () => {
window.scrollBy({
top: window.innerHeight / 2,
behavior: 'smooth'
});
});
}

/* ======================================
   RESPONSIVE NAVIGATION MENU
====================================== */

const menuBtn =
    document.getElementById("hamburgerBtn");

const navMenu =
    document.getElementById("navMenu");

const closeBtn =
    document.getElementById("closeMenu");

const overlay =
    document.getElementById("menuOverlay");


const allNavLinks =
    document.querySelectorAll(
        "#desktopNav a, #navMenu a"
    );
    function openMenu() {

    if (!menuBtn || !navMenu || !overlay) {
        return;
    }

    navMenu.classList.add("active");

    overlay.classList.add("active");

    menuBtn.classList.add("active");

    menuBtn.setAttribute(
        "aria-expanded",
        "true"
    );

    document.body.classList.add(
        "drawer-open"
    );


    const icon =
        menuBtn.querySelector("i");

    if (icon) {

        icon.classList.replace(
            "fa-bars",
            "fa-xmark"
        );

    }
}
function closeMenu() {

    if (!menuBtn || !navMenu || !overlay) {
        return;
    }

    navMenu.classList.remove("active");

    overlay.classList.remove("active");

    menuBtn.classList.remove("active");

    menuBtn.setAttribute(
        "aria-expanded",
        "false"
    );

    document.body.classList.remove(
        "drawer-open"
    );


    const icon =
        menuBtn.querySelector("i");

    if (icon) {

        icon.classList.replace(
            "fa-xmark",
            "fa-bars"
        );

    }
}
if (menuBtn) {

    menuBtn.addEventListener(
        "click",
        () => {

            if (
                navMenu.classList.contains(
                    "active"
                )
            ) {

                closeMenu();

            } else {

                openMenu();

            }

        }
    );

}
if (closeBtn) {

    closeBtn.addEventListener(
        "click",
        closeMenu
    );

}


if (overlay) {

    overlay.addEventListener(
        "click",
        closeMenu
    );

}
document.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    }
);
allNavLinks.forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            const id =
                link.getAttribute("href");


            if (
                !id ||
                !id.startsWith("#")
            ) {

                return;

            }


            const section =
                document.querySelector(id);


            if (section) {

                event.preventDefault();

                section.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }


            // Remove active from all links
            allNavLinks.forEach(
                (item) => {

                    item.classList.remove(
                        "active"
                    );

                }
            );


            // Make corresponding
            // desktop + drawer links active
            document
                .querySelectorAll(
                    `a[href="${id}"]`
                )
                .forEach(
                    (item) => {

                        item.classList.add(
                            "active"
                        );

                    }
                );


            // Close drawer
            if (
                link.closest("#navMenu")
            ) {

                closeMenu();

            }

        }
    );

});
const sections =
    document.querySelectorAll(
        "main[id], section[id]"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(
            (section) => {

                if (
                    window.scrollY >=
                    section.offsetTop - 120
                ) {

                    current =
                        section.id;

                }

            }
        );


        if (!current) {
            return;
        }


        allNavLinks.forEach(
            (link) => {

                link.classList.toggle(

                    "active",

                    link.getAttribute(
                        "href"
                    ) === `#${current}`

                );

            }
        );

    }
);
const header =
    document.querySelector("header");


window.addEventListener(
    "scroll",
    () => {

        if (header) {

            header.classList.toggle(
                "header-shadow",
                window.scrollY > 30
            );

        }

    }
);

/* ======================================
   CERTIFICATE / DOCUMENT VIEWER MODAL
====================================== */
// key features sections start
// key features sections
(() => {
  const kfSection = document.getElementById('features');
  const kfTrack = document.getElementById('carouselTrack');
  const kfStage = document.getElementById('carouselStage');
  const kfDotsWrap = document.getElementById('paginationDots');
  const kfPrevBtn = document.getElementById('prevBtn');
  const kfNextBtn = document.getElementById('nextBtn');

  if (!kfTrack || !kfStage || !kfDotsWrap) return;

  const kfFeatures = [
  {
    icon: 'fa-solid fa-users-gear',
    title: 'Dual User Platform',
    desc: 'Customers and barbers can access the same platform with separate dashboards.'
  },
  {
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'Quick OTP Login',
    desc: 'Secure login using your mobile number and one-time password.'
  },
  {
    icon: 'fa-solid fa-location-dot',
    title: 'Nearby Salons',
    desc: 'Find nearby salons with location, rating, and directions.'
  },
  {
    icon: 'fa-solid fa-scissors',
    title: 'Choose Barber & Services',
    desc: 'Choose your favorite barber, explore salon services, and view pricing in one place.'
  },
  {
    icon: 'fa-solid fa-calendar-check',
    title: 'Flexible Time Slots',
    desc: 'Choose your preferred date and time slot based on real-time barber availability.'
  },
  {
    icon: 'fa-solid fa-bell',
    title: 'Booking Notifications',
    desc: 'Receive instant notifications for bookings, reminders, cancellations, and any updates.'
  },
  {
    icon: 'fa-solid fa-star-half-stroke',
    title: 'Reviews & Feedback',
    desc: 'View your booking history and rate your salon experience with reviews and feedback.'
  },
  {
    icon: 'fa-solid fa-tags',
    title: 'Exclusive Offers',
    desc: 'Enjoy exciting discounts, cashback offers, and special deals on salon bookings.'
  },
  {
    icon: 'fa-solid fa-headset',
    title: '24x7 Support',
    desc: 'Our support team is available 24x7 to assist customers and barbers with any technical issues.'
  }
];
const kfTotal = kfFeatures.length;
  const KF_AUTO_DELAY = 2600;
  const KF_SLIDE_DURATION = 650;

  let kfCurrentPos = kfTotal + 2;
  let kfIsTransitioning = false;
  let kfInView = false;
  let kfIsHovered = false;
  let kfTimer = null;
  let kfFallbackTimer = null;
  let kfTouchStartX = 0;

  const kfRealIndex = (pos) => ((pos % kfTotal) + kfTotal) % kfTotal;

  function kfBuildCards() {
    kfTrack.innerHTML = '';
    const loopList = [...kfFeatures, ...kfFeatures, ...kfFeatures];

    loopList.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'feature-card';
      card.dataset.pos = idx;
      card.innerHTML = `
        <div class="icon-bubble"><i class="${item.icon}"></i></div>
        <h3>${item.title}</h3>
        <div class="card-bar"></div>
        <p>${item.desc}</p>
      `;
      card.addEventListener('click', () => {
        if (kfIsTransitioning || idx === kfCurrentPos) return;
        kfIsTransitioning = true;
        kfCurrentPos = idx;
        kfRender(true);
        kfScheduleFallback();
        kfRestartAuto();
      });
      kfTrack.appendChild(card);
    });
  }

  function kfBuildDots() {
    kfDotsWrap.innerHTML = '';
    for (let i = 0; i < kfTotal; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'p-dot';
      dot.setAttribute('aria-label', `Feature ${i + 1}`);
      dot.innerHTML = '<span class="p-dot-progress"></span>';
      dot.addEventListener('click', () => {
        if (kfIsTransitioning) return;
        kfIsTransitioning = true;
        kfCurrentPos = kfTotal + i;
        kfRender(true);
        kfScheduleFallback();
        kfRestartAuto();
      });
      kfDotsWrap.appendChild(dot);
    }
  }

  function kfUpdateDots(animateProgress = true) {
    const realIdx = kfRealIndex(kfCurrentPos);
    kfDotsWrap.querySelectorAll('.p-dot').forEach((dot, idx) => {
      const isActive = idx === realIdx;
      dot.classList.remove('active');
      const bar = dot.querySelector('.p-dot-progress');
      if (bar) bar.style.animation = 'none';

      if (isActive) {
        void dot.offsetWidth;
        dot.classList.add('active');
        if (bar) {
          const shouldAnimate = animateProgress && kfInView && !document.hidden;
          bar.style.animation = shouldAnimate ? `dotFill ${KF_AUTO_DELAY}ms linear forwards` : 'none';
        }
      }
    });
  }

  function kfRender(animate = true) {
    const cards = kfTrack.querySelectorAll('.feature-card');
    cards.forEach((card, idx) => card.classList.toggle('is-center', idx === kfCurrentPos));
    kfUpdateDots(animate);

    kfTrack.style.transition = animate
      ? `transform ${KF_SLIDE_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`
      : 'none';

    const target = cards[kfCurrentPos];
    if (!target) return;

    const translateX = kfStage.clientWidth / 2 - (target.offsetLeft + target.offsetWidth / 2);
    kfTrack.style.transform = `translateX(${translateX}px)`;
  }

  function kfFinishTransition() {
    if (kfFallbackTimer) {
      clearTimeout(kfFallbackTimer);
      kfFallbackTimer = null;
    }
    kfIsTransitioning = false;

    if (kfCurrentPos >= kfTotal * 2) {
      kfCurrentPos -= kfTotal;
      kfRender(false);
    } else if (kfCurrentPos < kfTotal) {
      kfCurrentPos += kfTotal;
      kfRender(false);
    }
  }

  function kfScheduleFallback() {
    if (kfFallbackTimer) clearTimeout(kfFallbackTimer);
    kfFallbackTimer = setTimeout(kfFinishTransition, KF_SLIDE_DURATION + 120);
  }

  function kfNext() {
    if (kfIsTransitioning) return;
    kfIsTransitioning = true;
    kfCurrentPos += 1;
    kfRender(true);
    kfScheduleFallback();
  }

  function kfPrev() {
    if (kfIsTransitioning) return;
    kfIsTransitioning = true;
    kfCurrentPos -= 1;
    kfRender(true);
    kfScheduleFallback();
  }

  function kfStopAuto() {
    if (kfTimer) {
      clearInterval(kfTimer);
      kfTimer = null;
    }
  }

  function kfStartAuto() {
    kfStopAuto();
    if (!kfInView || kfIsHovered || document.hidden) return;
    kfTimer = setInterval(kfNext, KF_AUTO_DELAY);
  }

  function kfRestartAuto() {
    kfStartAuto();
  }

  kfTrack.addEventListener('transitionend', (e) => {
    if (e.target === kfTrack && e.propertyName === 'transform') kfFinishTransition();
  });

  kfNextBtn?.addEventListener('click', () => { kfNext(); kfRestartAuto(); });
  kfPrevBtn?.addEventListener('click', () => { kfPrev(); kfRestartAuto(); });

  kfStage.addEventListener('mouseenter', () => {
    kfIsHovered = true;
    kfStopAuto();
  });

  kfStage.addEventListener('mouseleave', () => {
    kfIsHovered = false;
    kfStartAuto();
  });

  kfStage.addEventListener('touchstart', (e) => {
    kfTouchStartX = e.changedTouches[0].screenX;
    kfStopAuto();
  }, { passive: true });

  kfStage.addEventListener('touchend', (e) => {
    const diff = kfTouchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) diff > 0 ? kfNext() : kfPrev();
    kfStartAuto();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!kfInView) return;
    const modalOpen =
      document.getElementById('lightboxOverlay')?.classList.contains('open') ||
      document.getElementById('ssModal')?.classList.contains('open') ||
      document.getElementById('certificateModel')?.classList.contains('show') ||
      document.getElementById('videoModal')?.classList.contains('is-open') ||
      document.getElementById('videoModal')?.style.display === 'flex';
    if (modalOpen) return;
    if (e.key === 'ArrowRight') { kfNext(); kfRestartAuto(); }
    if (e.key === 'ArrowLeft') { kfPrev(); kfRestartAuto(); }
  });

  document.addEventListener('visibilitychange', () => {
    document.hidden ? kfStopAuto() : kfStartAuto();
  });

  window.addEventListener('resize', () => kfRender(false));

  kfBuildCards();
  kfBuildDots();
  kfRender(false);

  if (kfSection && 'IntersectionObserver' in window) {
    const kfObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        kfInView = Boolean(entry && entry.isIntersecting);
        kfSection.classList.toggle('in-view', kfInView);
        if (kfInView) {
          kfUpdateDots(true);
          kfStartAuto();
        } else {
          kfStopAuto();
        }
      },
      { threshold: 0.25 }
    );
    kfObserver.observe(kfSection);
  } else {
    kfInView = true;
    kfSection?.classList.add('in-view');
    kfStartAuto();
  }
})();
// key features section end
// 4 steps booking step 
const bookingSteps = [
  {
    stepNumber: '01',
    icon: 'fa-solid fa-magnifying-glass',
    title: 'Search Salon',
    desc: 'Search for the best salons near you based on your location.',
    image: './img/step1.png'
  },
  {
    stepNumber: '02',
    icon: 'fa-solid fa-scissors',
    title: 'Choose Service',
    desc: 'Choose your desired service from the wide range of services.',
    image: './img/step2.png'
  },
  {
    stepNumber: '03',
    icon: 'fa-regular fa-calendar-check',
    title: 'Select Date & Time',
    desc: 'Pick the date and time that suits you best.',
    image: './img/step3.png'
  },
  {
    stepNumber: '04',
    icon: 'fa-solid fa-check',
    title: 'Confirm Booking',
    desc: "Confirm your booking and relax! We'll take care of the rest.",
    image: './img/step4.png'
  }
];

const stepsGrid = document.getElementById('stepsGrid');
const stepNodes = document.querySelectorAll('.step-node');
const stepperLineFill = document.getElementById('stepperLineFill');
const mobileDotsWrap = document.getElementById('mobileDots');

const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let activeStep = 0;
let lightboxIndex = 0;
let autoTimer = null;
let scrollSyncTimer = null;
let isPaused = false;
let isProgrammaticScroll = false;
const AUTO_INTERVAL = 2600;

function isCompactViewport() {
  return window.innerWidth <= 1024;
}

function renderCards() {
  stepsGrid.innerHTML = '';
  mobileDotsWrap.innerHTML = '';

  bookingSteps.forEach((step, index) => {
    const card = document.createElement('div');
    card.className = 'step-card';
    card.dataset.step = index;

    card.innerHTML = `
      <div class="step-icon-bubble">
        <i class="${step.icon}"></i>
      </div>
      <h3>${step.title}</h3>
      <p>${step.desc}</p>
      <div class="screenshot-frame" title="Click to zoom screenshot">
        <img src="${step.image}" alt="${step.title}" loading="lazy" />
        <span class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
      </div>
    `;

    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      const frame = card.querySelector('.screenshot-frame');
      frame.innerHTML = `
        <div class="img-fallback">
          <i class="fa-regular fa-image"></i>
          <span>Add ${step.image}</span>
        </div>
      `;
    });

    card.addEventListener('click', () => {
      setActiveStep(index, isCompactViewport());
      restartAuto();
    });

    const frame = card.querySelector('.screenshot-frame');
    frame.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(index);
    });

    card.addEventListener('mouseenter', () => {
      isPaused = true;
    });
    card.addEventListener('mouseleave', () => {
      isPaused = false;
    });

    stepsGrid.appendChild(card);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'm-dot';
    dot.setAttribute('aria-label', `Go to Step ${step.stepNumber}`);
    dot.addEventListener('click', () => {
      setActiveStep(index, true);
      restartAuto();
    });
    mobileDotsWrap.appendChild(dot);
  });
}

function centerCardInTrack(card) {
  if (!card || !isCompactViewport()) return;

  const targetLeft =
    card.offsetLeft - (stepsGrid.clientWidth - card.clientWidth) / 2;

  isProgrammaticScroll = true;
  stepsGrid.scrollTo({
    left: Math.max(0, targetLeft),
    behavior: 'smooth'
  });

  clearTimeout(scrollSyncTimer);
  scrollSyncTimer = setTimeout(() => {
    isProgrammaticScroll = false;
  }, 550);
}

function setActiveStep(index, shouldCenter = false) {
  activeStep = index;

  stepNodes.forEach((node, idx) => {
    node.classList.toggle('active', idx === activeStep);
    node.classList.toggle('completed', idx < activeStep);
  });
  stepperLineFill.style.width = `${activeStep * 25}%`;

  mobileDotsWrap.querySelectorAll('.m-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === activeStep);
  });

  const cards = stepsGrid.querySelectorAll('.step-card');
  cards.forEach((card, idx) => {
    card.classList.toggle('active', idx === activeStep);
    card.classList.toggle('completed', idx < activeStep);
  });

  if (shouldCenter) {
    centerCardInTrack(cards[activeStep]);
  }
}

// Calm manual swipe sync (prevents fast multi-step skipping)
stepsGrid.addEventListener(
  'scroll',
  () => {
    if (!isCompactViewport() || isProgrammaticScroll) return;

    clearTimeout(scrollSyncTimer);
    scrollSyncTimer = setTimeout(() => {
      const cards = [...stepsGrid.querySelectorAll('.step-card')];
      const trackCenter = stepsGrid.scrollLeft + stepsGrid.clientWidth / 2;

      let closestIdx = activeStep;
      let minDist = Infinity;

      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(trackCenter - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx !== activeStep) {
        setActiveStep(closestIdx, false);
        restartAuto();
      }
    }, 140);
  },
  { passive: true }
);

function startAuto() {
  stopAuto();
  autoTimer = setInterval(() => {
    if (!isPaused && !lightboxOverlay.classList.contains('open')) {
      const next = (activeStep + 1) % bookingSteps.length;
      setActiveStep(next, isCompactViewport());
    }
  }, AUTO_INTERVAL);
}

function stopAuto() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
  }
}

function restartAuto() {
  startAuto();
}

stepNodes.forEach((node) => {
  node.addEventListener('click', () => {
    const idx = Number(node.dataset.step);
    setActiveStep(idx, isCompactViewport());
    restartAuto();
  });
});

// Lightbox
function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  lightboxOverlay.classList.add('open');
  lightboxOverlay.setAttribute('aria-hidden', 'false');
}

function updateLightbox() {
  const step = bookingSteps[lightboxIndex];
  lightboxImg.src = step.image;
  lightboxImg.alt = step.title;
  lightboxCaption.textContent = `Step ${step.stepNumber}: ${step.title}`;
}

function closeLightbox() {
  lightboxOverlay.classList.remove('open');
  lightboxOverlay.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex - 1 + bookingSteps.length) % bookingSteps.length;
  updateLightbox();
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex + 1) % bookingSteps.length;
  updateLightbox();
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', (e) => {
  if (e.target === lightboxOverlay) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightboxOverlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') {
    lightboxIndex = (lightboxIndex + 1) % bookingSteps.length;
    updateLightbox();
  }
  if (e.key === 'ArrowLeft') {
    lightboxIndex = (lightboxIndex - 1 + bookingSteps.length) % bookingSteps.length;
    updateLightbox();
  }
});

// Keep active card centered when resizing tablet/mobile viewport
window.addEventListener('resize', () => {
  if (isCompactViewport()) {
    const cards = stepsGrid.querySelectorAll('.step-card');
    centerCardInTrack(cards[activeStep]);
  } else {
    stepsGrid.scrollTo({ left: 0, behavior: 'auto' });
  }
});

// Tab Visibility API
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAuto();
  else startAuto();
});

renderCards();
setActiveStep(0, false);
startAuto();
// 4 steps booking end
// AppScreenshot section start
(() => {
  const section = document.getElementById('screenshots');
  const track = document.getElementById('ssTrack');
  const stage = document.getElementById('ssStage');
  const dotsWrap = document.getElementById('ssDots');
  const prevBtn = document.getElementById('ssPrevBtn');
  const nextBtn = document.getElementById('ssNextBtn');
  const tabs = document.querySelectorAll('.mode-tab');

  const modal = document.getElementById('ssModal');
  const modalBackdrop = document.getElementById('ssModalBackdrop');
  const modalClose = document.getElementById('ssModalClose');
  const modalPrev = document.getElementById('ssModalPrev');
  const modalNext = document.getElementById('ssModalNext');
  const modalImg = document.getElementById('ssModalImg');
  const modalTitle = document.getElementById('ssModalTitle');
  const modalCounter = document.getElementById('ssModalCounter');

  if (!section || !track || !stage || !dotsWrap) return;

  // Update local ./img/ filenames or use "ls:<localStorageKey>"
  const ssData = {
    mobile: [
      { src: './img/mobile.png', title: '01. Home', desc: 'Discover top salons near you and exciting offers.' },
      { src: './img/mobile2.png', title: '02. Select Service', desc: 'Choose your preferred service from a wide range.' },
      { src: './img/mobile3.png', title: '03. Select Date & Time', desc: 'Pick a convenient date and time.' },
      { src: './img/mobile4.png', title: '04. Booking Summary', desc: 'Review booking details before confirmation.' },
      { src: './img/mobile5.png', title: '05. Booking Confirmed', desc: 'Instant booking confirmation and calendar sync.' },
      { src: './img/mobile6.png', title: '03. Select Date & Time', desc: 'Pick a convenient date and time.' },
      { src: './img/step3.png', title: '04. Booking Summary', desc: 'Review booking details before confirmation.' },
    ],
    dashboard: [
      { src: './img/dashboard1.webp', title: 'Dashboard Overview', desc: 'Appointments, revenue, and live analytics.' },
      { src: './img/dashboard1.webp', title: 'Appointments Queue', desc: 'Manage customer bookings and status.' },
      { src: './img/dashboard3.webp', title: 'Staff & Services', desc: 'Assign stylists, pricing, and working hours.' },
      { src: './img/dashboard4.webp', title: 'Earnings & Offers', desc: 'Track payouts and promotional coupons.' },
      { src: './img/dashboard5.webp', title: 'Appointments Queue', desc: 'Manage customer bookings and status.' },
      { src: './img/dashboard6.webp', title: 'Staff & Services', desc: 'Assign stylists, pricing, and working hours.' }
    ]
  };

  const AUTO_DELAY = 2600;
  const SLIDE_MS = 650;

  let currentMode = 'mobile';
  let currentPos = 0;
  let modalIndex = 0;
  let isTransitioning = false;
  let fallbackTimer = null;
  let autoTimer = null;
  let isModalOpen = false;
  let lastTriggerEl = null;

  let touchStartX = 0;
  let touchMoved = false;
  let modalTouchStartX = 0;

  const getList = () => ssData[currentMode];
  const realIndex = (pos) => {
    const len = getList().length;
    return ((pos % len) + len) % len;
  };

  function resolveImageSrc(src) {
    if (!src) return '';
    if (src.startsWith('ls:')) {
      return localStorage.getItem(src.slice(3)) || '';
    }
    return src;
  }

  function buildTrack() {
    const list = getList();
    const tripled = [...list, ...list, ...list];
    track.innerHTML = '';

    tripled.forEach((item, idx) => {
      const realIdx = idx % list.length;
      const resolvedSrc = resolveImageSrc(item.src);

      const slide = document.createElement('div');
      slide.className = 'ss-slide';

      const mediaBox = document.createElement('div');
      mediaBox.className = 'ss-media-box';

      if (resolvedSrc) {
        const img = document.createElement('img');
        img.src = resolvedSrc;
        img.alt = item.title;
        img.loading = 'eager';
        img.addEventListener('error', () => {
          mediaBox.innerHTML = `
            <div class="ss-img-fallback">
              <i class="fa-regular fa-image"></i>
              <span>${item.title}</span>
            </div>
          `;
        });
        mediaBox.appendChild(img);
      } else {
        mediaBox.innerHTML = `
          <div class="ss-img-fallback">
            <i class="fa-regular fa-image"></i>
            <span>${item.title}</span>
          </div>
        `;
      }

      const caption = document.createElement('div');
      caption.className = 'ss-caption';
      caption.innerHTML = `<strong>${item.title}</strong><span>${item.desc}</span>`;

      slide.appendChild(mediaBox);
      slide.appendChild(caption);

      slide.addEventListener('click', (e) => {
        if (touchMoved) return;
        openModal(realIdx, e.currentTarget);
      });

      track.appendChild(slide);
    });

    dotsWrap.innerHTML = '';
    list.forEach((item, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'ss-dot';
      dot.setAttribute('aria-label', item.title);
      dot.addEventListener('click', () => {
        currentPos = list.length + i;
        renderTrack(true);
        restartAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function renderTrack(animate = true) {
    const list = getList();
    const slides = track.querySelectorAll('.ss-slide');
    const target = slides[currentPos];
    if (!target) return;

    slides.forEach((s, i) => s.classList.toggle('is-focus', i === currentPos));

    track.style.transition = animate
      ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
      : 'none';

    const offset = stage.clientWidth / 2 - (target.offsetLeft + target.offsetWidth / 2);
    track.style.transform = `translateX(${offset}px)`;

    const active = realIndex(currentPos);
    dotsWrap.querySelectorAll('.ss-dot').forEach((d, idx) => {
      d.classList.toggle('active', idx === active);
    });
  }

  function finishSlide() {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    isTransitioning = false;
    const len = getList().length;

    if (currentPos >= len * 2) {
      currentPos -= len;
      renderTrack(false);
    } else if (currentPos < len) {
      currentPos += len;
      renderTrack(false);
    }
  }

  function slideNext() {
    if (isTransitioning || isModalOpen) return;
    isTransitioning = true;
    currentPos += 1;
    renderTrack(true);
    fallbackTimer = setTimeout(finishSlide, SLIDE_MS + 120);
  }

  function slidePrev() {
    if (isTransitioning || isModalOpen) return;
    isTransitioning = true;
    currentPos -= 1;
    renderTrack(true);
    fallbackTimer = setTimeout(finishSlide, SLIDE_MS + 120);
  }

  function startAuto() {
    stopAuto();
    if (isModalOpen || document.hidden) return;
    autoTimer = setInterval(slideNext, AUTO_DELAY);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAuto() {
    startAuto();
  }

  function switchMode(mode) {
    currentMode = mode;
    section.dataset.mode = mode;
    tabs.forEach((t) => {
      const isMatch = t.dataset.mode === mode;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });
    currentPos = getList().length;
    isTransitioning = false;
    buildTrack();
    renderTrack(false);
    restartAuto();
  }

  function preloadNeighbors(index) {
    const list = getList();
    if (!list.length) return;
    const prevIdx = (index - 1 + list.length) % list.length;
    const nextIdx = (index + 1) % list.length;
    [prevIdx, nextIdx].forEach((i) => {
      const src = resolveImageSrc(list[i].src);
      if (src) {
        const pre = new Image();
        pre.src = src;
      }
    });
  }

  function renderModal() {
    const list = getList();
    const item = list[modalIndex];
    const src = resolveImageSrc(item.src);
    modalImg.src = src;
    modalImg.alt = item.title;
    modalTitle.textContent = `${item.title} — ${item.desc}`;
    modalCounter.textContent = `${modalIndex + 1} / ${list.length}`;
    preloadNeighbors(modalIndex);
  }

  function openModal(index, triggerEl = null) {
    lastTriggerEl = triggerEl;
    modalIndex = index;
    isModalOpen = true;
    stopAuto();
    document.body.classList.add('ss-modal-open');
    renderModal();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalClose?.focus();
  }

  function closeModal() {
    isModalOpen = false;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('ss-modal-open');
    currentPos = getList().length + modalIndex;
    renderTrack(false);
    lastTriggerEl?.focus?.();
    startAuto();
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => switchMode(tab.dataset.mode)));
  nextBtn?.addEventListener('click', () => { slideNext(); restartAuto(); });
  prevBtn?.addEventListener('click', () => { slidePrev(); restartAuto(); });

  track.addEventListener('transitionend', (e) => {
    if (e.target === track && e.propertyName === 'transform') finishSlide();
  });

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', () => { if (!isModalOpen) startAuto(); });

  stage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchMoved = false;
    stopAuto();
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    if (Math.abs(e.changedTouches[0].screenX - touchStartX) > 10) {
      touchMoved = true;
    }
  }, { passive: true });

  stage.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) {
      diff > 0 ? slideNext() : slidePrev();
    }
    setTimeout(() => { touchMoved = false; }, 60);
    if (!isModalOpen) startAuto();
  }, { passive: true });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => {
    const len = getList().length;
    modalIndex = (modalIndex - 1 + len) % len;
    renderModal();
  });
  modalNext?.addEventListener('click', () => {
    const len = getList().length;
    modalIndex = (modalIndex + 1) % len;
    renderModal();
  });

  modal?.addEventListener('touchstart', (e) => {
    modalTouchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal?.addEventListener('touchend', (e) => {
    const diff = modalTouchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? modalNext?.click() : modalPrev?.click();
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!isModalOpen) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') modalPrev?.click();
    if (e.key === 'ArrowRight') modalNext?.click();
  });

  document.addEventListener('visibilitychange', () => {
    document.hidden ? stopAuto() : (!isModalOpen && startAuto());
  });

  window.addEventListener('resize', () => renderTrack(false));

  switchMode('mobile');
})();
// AppScreenshort section end
// Coupon Code Copy-to-Clipboard Logic
document.querySelectorAll(".coupon-copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const box = btn.closest(".coupon-box");
    const codeEl = box.querySelector(".coupon-code");
    const code = codeEl.textContent.trim();

    const showCopied = () => {
      const originalHTML = btn.innerHTML;
      btn.classList.add("is-copied");
      btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Copied!</span>';

      setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.innerHTML = originalHTML;
      }, 1800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(showCopied).catch(showCopied);
    } else {
      const temp = document.createElement("textarea");
      temp.value = code;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showCopied();
    }
  });
});



// Monthly & Yearly Pricing Dynamic Toggle Logic
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const starterPrice = document.getElementById("starterPrice");
const proPrice = document.getElementById("proPrice");
const premPrice = document.getElementById("premPrice");
const benefitLines = document.querySelectorAll(".card-benefit-line");

const couponBoxes = document.querySelectorAll(".coupon-box");

if (monthlyBtn && yearlyBtn) {
  monthlyBtn.addEventListener("click", () => {
    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active");

    starterPrice.textContent = "99";
    proPrice.textContent = "149";
    premPrice.textContent = "199";

    benefitLines.forEach((line) => {
      line.textContent = line.dataset.monthly;
    });
  });

  yearlyBtn.addEventListener("click", () => {
    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");

    starterPrice.textContent = "79";
    proPrice.textContent = "119";
    premPrice.textContent = "159";

    benefitLines.forEach((line) => {
      line.textContent = line.dataset.yearly;
    });
  });

  document.getElementById("monthlyBtn")?.addEventListener("click", () => {
  couponBoxes.forEach((box) => {
    box.querySelector(".coupon-text").textContent = box.dataset.monthlyLabel;
    box.querySelector(".coupon-code").textContent = box.dataset.monthlyCode;
  });
});

document.getElementById("yearlyBtn")?.addEventListener("click", () => {
  couponBoxes.forEach((box) => {
    box.querySelector(".coupon-text").textContent = box.dataset.yearlyLabel;
    box.querySelector(".coupon-code").textContent = box.dataset.yearlyCode;
  });
});
}
 // for upcoming features 
document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth <= 640) {
    document
      .querySelectorAll(".guarantee-modern-grid, .upcoming-modern-grid")
      .forEach((grid) => {
        if (!grid.dataset.cloned) {
          grid.innerHTML += grid.innerHTML;
          grid.dataset.cloned = "true";
        }
      });
  }
});
//bussiness partner section start
/* ======================================
   BUSINESS PARTNERSHIP TESTIMONIALS
   Slow Right-to-Left Infinite Auto-Slide
====================================== */
(() => {
  const bpTrack = document.getElementById('bpTrack');
  const bpViewport = document.getElementById('bpViewport');
  const bpPrevBtn = document.getElementById('bpPrevBtn');
  const bpNextBtn = document.getElementById('bpNextBtn');

  if (!bpTrack) return;

  const bpReviews = [
    {
      name: 'Rohit Verma',
      role: 'Salon Owner, Delhi',
      avatar: './img/1.jpg',
      text: 'SalonApp ne hamare business ko next level pe le gaya. Online bookings se revenue double ho gaya!'
    },
    {
      name: 'Neha Singh',
      role: 'Salon Owner, Lucknow',
      avatar: './img/2.jpg',
      text: 'Dashboard bahut easy hai aur customer management ekdum perfect.'
    },
    {
      name: 'Ankit Gupta',
      role: 'Business Partner',
      avatar: './img/3.jpg',
      text: 'SalonApp ek scalable platform hai. Great team, great vision!'
    },
    {
      name: 'Sita Kumari',
      role: 'Salon Owner, Jaipur',
      avatar: './img/4.jpg',
      text: 'Live queue aur smart reminders se walk-in customers ka waiting time kaafi kam ho gaya.'
    }
  ];

  const bpTotal = bpReviews.length;
  const BP_AUTO_DELAY = 3200;
  const BP_SLIDE_MS = 900;

  let bpIndex = bpTotal;
  let bpIsMoving = false;
  let bpAutoTimer = null;
  let bpFallbackTimer = null;
  let bpTouchStartX = 0;

  function bpRenderCards() {
    const loopItems = [...bpReviews, ...bpReviews, ...bpReviews];
    bpTrack.innerHTML = loopItems.map((item) => `
      <div class="bp-testimonial-card">
        <div class="bp-person">
          <img src="${item.avatar}" alt="${item.name}" loading="lazy" />
          <div>
            <h4>${item.name}</h4>
            <span>${item.role}</span>
          </div>
        </div>
        <p>${item.text}</p>
        <div class="bp-stars">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
        </div>
      </div>
    `).join('');
  }

  function bpStepWidth() {
    const firstCard = bpTrack.children[0];
    if (!firstCard) return 0;
    const gap = parseFloat(getComputedStyle(bpTrack).gap) || 20;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function bpRender(animate = true) {
    const step = bpStepWidth();
    if (!step) return;
    bpTrack.style.transition = animate
      ? `transform ${BP_SLIDE_MS}ms cubic-bezier(0.25, 0.8, 0.25, 1)`
      : 'none';
    bpTrack.style.transform = `translateX(${-bpIndex * step}px)`;
  }

  function bpFinishSlide() {
    if (bpFallbackTimer) {
      clearTimeout(bpFallbackTimer);
      bpFallbackTimer = null;
    }
    bpIsMoving = false;

    if (bpIndex >= bpTotal * 2) {
      bpIndex -= bpTotal;
      bpRender(false);
    } else if (bpIndex < bpTotal) {
      bpIndex += bpTotal;
      bpRender(false);
    }
  }

  function bpScheduleFallback() {
    if (bpFallbackTimer) clearTimeout(bpFallbackTimer);
    bpFallbackTimer = setTimeout(bpFinishSlide, BP_SLIDE_MS + 120);
  }

  function bpSlideRightToLeft() {
    if (bpIsMoving) return;
    bpIsMoving = true;
    bpIndex += 1;
    bpRender(true);
    bpScheduleFallback();
  }

  function bpSlideLeftToRight() {
    if (bpIsMoving) return;
    bpIsMoving = true;
    bpIndex -= 1;
    bpRender(true);
    bpScheduleFallback();
  }

  function bpStopAuto() {
    if (bpAutoTimer) {
      clearInterval(bpAutoTimer);
      bpAutoTimer = null;
    }
  }

  function bpStartAuto() {
    bpStopAuto();
    bpAutoTimer = setInterval(bpSlideRightToLeft, BP_AUTO_DELAY);
  }

  bpTrack.addEventListener('transitionend', (e) => {
    if (e.target === bpTrack && e.propertyName === 'transform') {
      bpFinishSlide();
    }
  });

  bpNextBtn?.addEventListener('click', () => {
    bpSlideRightToLeft();
    bpStartAuto();
  });

  bpPrevBtn?.addEventListener('click', () => {
    bpSlideLeftToRight();
    bpStartAuto();
  });

  bpViewport?.addEventListener('mouseenter', bpStopAuto);
  bpViewport?.addEventListener('mouseleave', bpStartAuto);

  bpViewport?.addEventListener('touchstart', (e) => {
    bpTouchStartX = e.changedTouches[0].screenX;
    bpStopAuto();
  }, { passive: true });

  bpViewport?.addEventListener('touchend', (e) => {
    const diff = bpTouchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? bpSlideRightToLeft() : bpSlideLeftToRight();
    }
    bpStartAuto();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    document.hidden ? bpStopAuto() : bpStartAuto();
  });

  window.addEventListener('resize', () => bpRender(false));

  bpRenderCards();
  bpRender(false);
  bpStartAuto();
})();
// bussiness partner section end
// FAQ section start
/* ======================================
   FAQ ACCORDION INTERACTION
====================================== */
(() => {
  const faqAccordion = document.getElementById('faqAccordion');
  if (!faqAccordion) return;

  const faqItems = faqAccordion.querySelectorAll('.faq-item');

  function closeFaqItem(item) {
    item.classList.remove('active');
    const btn = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-toggle-icon i');
    const answer = item.querySelector('.faq-answer');

    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (icon) {
      icon.classList.remove('fa-minus');
      icon.classList.add('fa-plus');
    }
    if (answer) answer.style.maxHeight = null;
  }

  function openFaqItem(item) {
    item.classList.add('active');
    const btn = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-toggle-icon i');
    const answer = item.querySelector('.faq-answer');

    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (icon) {
      icon.classList.remove('fa-plus');
      icon.classList.add('fa-minus');
    }
    if (answer) answer.style.maxHeight = `${answer.scrollHeight}px`;
  }

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-question');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isCurrentlyOpen = item.classList.contains('active');

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) closeFaqItem(otherItem);
      });

      if (isCurrentlyOpen) {
        closeFaqItem(item);
      } else {
        openFaqItem(item);
      }
    });
  });

  window.addEventListener('resize', () => {
    const activeAnswer = faqAccordion.querySelector('.faq-item.active .faq-answer');
    if (activeAnswer) {
      activeAnswer.style.maxHeight = `${activeAnswer.scrollHeight}px`;
    }
  });
})();
// FAQ section end
//contactUs section
document.addEventListener('DOMContentLoaded', () => {
  // 1. Light / Dark Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
  });

  // 2. Real localStorage Visitor Counter (Today & Total Horizontally)
  // Total Visitor Counter
  const totalKey = 'salonapp_total_visitors';
  const baseTotal = 254896;

  let totalCount = Number(localStorage.getItem(totalKey));
  if (!Number.isFinite(totalCount) || totalCount < baseTotal) {
    totalCount = baseTotal;
  }

  if (!sessionStorage.getItem('salonapp_counted_session')) {
    totalCount += 1;
    localStorage.setItem(totalKey, String(totalCount));
    sessionStorage.setItem('salonapp_counted_session', '1');
  }

  const totalEl = document.getElementById('totalVisitors');
  if (totalEl) {
    totalEl.textContent = totalCount.toLocaleString('en-IN');
  }

  // 3. Single Floating Accessibility Button (Vertical Expandable Menu)
  const fab = document.getElementById('a11yFab');
  const fabBtn = document.getElementById('a11yToggleBtn');

  function setFabOpen(isOpen) {
    if (!fab || !fabBtn) return;
    fab.classList.toggle('open', isOpen);
    fabBtn.setAttribute('aria-expanded', String(isOpen));
  }

  fabBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setFabOpen(!fab.classList.contains('open'));
  });

  document.addEventListener('click', (e) => {
    if (fab && !fab.contains(e.target)) {
      setFabOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setFabOpen(false);
    }
  });

  document.getElementById('fabScrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setFabOpen(false);
  });

  // 4. WhatsApp Support & Contact Form Submission
  document.getElementById('waSupportBtn')?.addEventListener('click', () => {
    window.open('https://wa.me/911234567890', '_blank', 'noopener');
  });

  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent successfully.');
    e.target.reset();
  });

  // 5. Map Fullscreen & Zoom Controls
  document.getElementById('mapFullscreenBtn')?.addEventListener('click', () => {
    const wrap = document.getElementById('mapWrap');
    if (!document.fullscreenElement) {
      wrap?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  let zoomDelta = 0.008;
  const mapFrame = document.getElementById('googleMapFrame');

  function updateMapZoom() {
    const lat = 28.6270;
    const lon = 77.3660;
    const bbox = `${lon - zoomDelta}%2C${lat - zoomDelta * 0.75}%2C${lon + zoomDelta}%2C${lat + zoomDelta * 0.75}`;
    if (mapFrame) {
      mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
    }
  }

  document.getElementById('zoomInBtn')?.addEventListener('click', () => {
    zoomDelta = Math.max(0.002, zoomDelta * 0.7);
    updateMapZoom();
  });

  document.getElementById('zoomOutBtn')?.addEventListener('click', () => {
    zoomDelta = Math.min(0.04, zoomDelta * 1.35);
    updateMapZoom();
  });
});
const fab = document.getElementById('a11yFab');
const fabBtn = document.getElementById('a11yToggleBtn');
const a11yPlayDemoBtn = document.getElementById('a11yPlayDemoBtn');

function setFabOpen(isOpen) {
  if (!fab || !fabBtn) return;
  fab.classList.toggle('open', isOpen);
  fabBtn.setAttribute('aria-expanded', String(isOpen));
}

fabBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const nextState = !fab.classList.contains('open');
  setFabOpen(nextState);
});

a11yPlayDemoBtn?.addEventListener('click', () => {
  setFabOpen(false);
  if (typeof openVideoModal === 'function') {
    openVideoModal();
  } else {
    document.getElementById('floatPlayDemoBtn')?.click();
  }
});

document.addEventListener('click', (e) => {
  if (fab && !fab.contains(e.target)) {
    setFabOpen(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setFabOpen(false);
  }
});
// admin dialog box
(() => {
  const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.dewaara.salon&pcampaignid=web_share';

  const HANDOFF_CONFIG = {
    admin: {
      title: 'SalonApp Admin Portal',
      subtitle: 'Secure redirect to the dedicated Admin Dashboard.',
      desc: 'Log in to manage appointments, stylist schedules, billing reports, and live customer queues.',
      urlLabel: 'https://dewaara.github.io/admin',
      href: 'https://dewaara.github.io/admin',
      cta: 'Visit Website',
      gif: './img/privacy1.gif'
    },
    register: {
      title: 'Register Your Salon on SalonApp',
      subtitle: 'Continue to the partner onboarding portal.',
      desc: 'Create your salon profile, upload services and pricing, and start receiving verified online bookings.',
      urlLabel: 'https://dewaara.github.io/admin',
      href: 'https://dewaara.github.io/admin',
      cta: 'Visit Website',
      gif: './img/privacy1.gif'
    }
  };

  // Keep all Download App anchors synced with Google Play Store URL
  document.querySelectorAll('a.header-download, a.btn-purple-lg, a.store-badge').forEach((el) => {
    if (el.getAttribute('href') === '#' || !el.getAttribute('href')) {
      el.setAttribute('href', PLAY_STORE_URL);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });

  const modal = document.getElementById('handoffModal');
  const closeBtn = document.getElementById('handoffCloseBtn');
  const titleEl = document.getElementById('handoffTitle');
  const subtitleEl = document.getElementById('handoffSubtitle');
  const descEl = document.getElementById('handoffDesc');
  const urlLabelEl = document.getElementById('handoffUrlLabel');
  const visitBtn = document.getElementById('handoffVisitBtn');
  const gifEl = document.getElementById('handoffGif');
  const copyBtn = document.getElementById('handoffCopyBtn');
  let copyResetTimer = null;

  if (!modal || !visitBtn) return;

  let lastTrigger = null;

  function resetCopyButton() {
  if (!copyBtn) return;
  if (copyResetTimer) {
    clearTimeout(copyResetTimer);
    copyResetTimer = null;
  }
  copyBtn.classList.remove('is-copied');
  copyBtn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>';
}

async function copyHandoffUrl() {
  if (!copyBtn) return;
  const textToCopy = (visitBtn?.href || urlLabelEl?.textContent || '').trim();
  if (!textToCopy) return;

  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(textToCopy);
      copied = true;
    }
  } catch (_) {
    copied = false;
  }

  if (!copied) {
    const temp = document.createElement('textarea');
    temp.value = textToCopy;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    copied = document.execCommand('copy');
    document.body.removeChild(temp);
  }

  if (copied) {
    copyBtn.classList.add('is-copied');
    copyBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Copied</span>';
    if (copyResetTimer) clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(resetCopyButton, 1800);
  }
}

copyBtn?.addEventListener('click', copyHandoffUrl);
 
  function openHandoff(mode, trigger) {
    const cfg = HANDOFF_CONFIG[mode] || HANDOFF_CONFIG.admin;
    lastTrigger = trigger || document.activeElement;

    if (titleEl) titleEl.textContent = cfg.title;
    if (subtitleEl) subtitleEl.textContent = cfg.subtitle;
    if (descEl) descEl.textContent = cfg.desc;
    if (urlLabelEl) urlLabelEl.textContent = cfg.urlLabel;
    visitBtn.href = cfg.href;
    visitBtn.querySelector('span').textContent = cfg.cta;

    if (gifEl && cfg.gif) {
      gifEl.src = cfg.gif;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeHandoff() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-handoff]');
    if (!trigger) return;
    e.preventDefault();
    openHandoff(trigger.getAttribute('data-handoff'), trigger);
  });

  closeBtn?.addEventListener('click', closeHandoff);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeHandoff();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeHandoff();
    }
  });
    
})();
// ending point
});
