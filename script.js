// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const closeMenu = document.getElementById("closeMenu");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => { 
  navMenu.classList.add("active"); 
  document.body.style.overflow = "hidden";
});

closeMenu.addEventListener("click", () => { 
  navMenu.classList.remove("active"); 
  document.body.style.overflow = "auto";
});

// Close menu when clicking on a link
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});

// SLIDER
const slides = document.getElementById("slides");
const slidesCount = slides.children.length;
let currentSlide = 0;

// Create slider controls
const sliderControls = document.getElementById("slider-controls");
for (let i = 0; i < slidesCount; i++) {
  const dot = document.createElement("div");
  dot.classList.add("slider-dot");
  if (i === 0) dot.classList.add("active");
  dot.setAttribute("data-slide", i);
  sliderControls.appendChild(dot);
  
  dot.addEventListener("click", () => {
    goToSlide(i);
  });
}

function goToSlide(index) {
  currentSlide = index;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Update active dot
  document.querySelectorAll(".slider-dot").forEach((dot, i) => {
    if (i === currentSlide) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slidesCount;
  goToSlide(currentSlide);
}

// Auto slide
setInterval(nextSlide, 5000);

// LEVELS TABS
const levelTabs = document.querySelectorAll(".level-tab");
const levelPanels = document.querySelectorAll(".level-panel");

levelTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-target");
    
    // Update active tab
    levelTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    
    // Show corresponding panel
    levelPanels.forEach(panel => {
      panel.classList.remove("active");
      if (panel.id === `${target}-panel`) {
        panel.classList.add("active");
      }
    });
  });
});

// TESTIMONIALS
const testimonialDots = document.querySelectorAll(".testimonial-dot");
const testimonials = document.querySelectorAll(".testimonial");

testimonialDots.forEach(dot => {
  dot.addEventListener("click", () => {
    const index = dot.getAttribute("data-index");
    
    // Update active dot
    testimonialDots.forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
    
    // Show corresponding testimonial
    testimonials.forEach((testimonial, i) => {
      testimonial.classList.remove("active");
      if (i == index) {
        testimonial.classList.add("active");
      }
    });
  });
});

// COUNTER ANIMATION
function animateCounter(element, target, duration) {
  let start = 0;
  const increment = target / (duration / 16);
  const updateCounter = () => {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };
  updateCounter();
}

// Animate stats when in viewport
function checkStatsInView() {
  const statsSection = document.querySelector('.stats');
  const rect = statsSection.getBoundingClientRect();
  const isInView = (rect.top <= window.innerHeight && rect.bottom >= 0);
  
  if (isInView) {
    animateCounter(document.getElementById('students-count'), 1250, 2000);
    animateCounter(document.getElementById('teachers-count'), 85, 2000);
    animateCounter(document.getElementById('success-rate'), 98, 2000);
    
    // Remove event listener after animation
    window.removeEventListener('scroll', checkStatsInView);
  }
}

window.addEventListener('scroll', checkStatsInView);
// Check on load as well
window.addEventListener('load', checkStatsInView);

// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// FORM SUBMISSION
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  // Simulate form submission
  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    alert("Merci! Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.");
    this.reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// NEWSLETTER FORM
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("Merci de vous être abonné à notre newsletter !");
  this.reset();
});