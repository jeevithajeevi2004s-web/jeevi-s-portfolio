// Jeevitha S - Portfolio Logic Implementation

// 1. Theme Management (Light / Dark Mode Toggle)
const themeToggleBtn = document.getElementById('theme-toggle');

// Check saved theme or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
}

themeToggleBtn.addEventListener('click', () => {
  let theme = 'dark';
  if (document.documentElement.getAttribute('data-theme') !== 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    theme = 'light';
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  localStorage.setItem('theme', theme);
});

// 2. Mobile Navigation Menu Toggle
const burger = document.getElementById('burger-menu');
const navLinks = document.getElementById('nav-menu');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks.classList.toggle('active');
  const isExpanded = burger.classList.contains('active');
  burger.setAttribute('aria-expanded', isExpanded);
});

// Close nav when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('active');
    burger.setAttribute('aria-expanded', false);
  });
});

// 3. Typewriter Effect
const typewriterElement = document.getElementById('typewriter-text');
const words = ["AI Developer", "Data Analyst", "ML Enthusiast", "Problem Solver"];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeSpeed = 120;

function typeEffect() {
  const currentWord = words[wordIdx];
  
  if (isDeleting) {
    typewriterElement.textContent = currentWord.substring(0, charIdx - 1);
    charIdx--;
    typeSpeed = 60; // speed up deletion
  } else {
    typewriterElement.textContent = currentWord.substring(0, charIdx + 1);
    charIdx++;
    typeSpeed = 120; // normal typing speed
  }
  
  if (!isDeleting && charIdx === currentWord.length) {
    isDeleting = true;
    typeSpeed = 1500; // pause before deleting
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    wordIdx = (wordIdx + 1) % words.length;
    typeSpeed = 500; // pause before typing next word
  }
  
  setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeEffect, 800);
});

// 4. Header Scroll State
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// 5. Active Section Spy
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    // Activate 150px before center
    if (pageYOffset >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href').includes(current)) {
      item.classList.add('active');
    }
  });
});

// 6. Intersection Observer for Stats Counter
const statsSection = document.querySelector('.stats-bar');
const statNums = document.querySelectorAll('.stat-num');
let animated = false;

const startCounterAnimation = () => {
  statNums.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-val'));
    const duration = 2000; // 2 seconds
    const stepTime = Math.max(Math.floor(duration / target), 30);
    let startValue = 0;
    
    const counterInterval = setInterval(() => {
      startValue += 1;
      stat.textContent = startValue;
      
      if (startValue >= target) {
        stat.textContent = target; // Ensure exact final value
        clearInterval(counterInterval);
      }
    }, stepTime);
  });
};

const observerOptions = {
  root: null,
  threshold: 0.2
};

const statsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !animated) {
      startCounterAnimation();
      animated = true;
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

if (statsSection) {
  statsObserver.observe(statsSection);
}

// 7. Scroll Reveal Animation Observer
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// 8. Dynamic Project Modal Details
const projectData = {
  medical: {
    title: "AI-based Medical Report Analyzer",
    category: "AI Classifier / Python / SQL Triage",
    problem: "Clinical test results are highly variable, making immediate health assessment challenging for administrative triage staff. Patient files can back up without early, automated prioritization.",
    solution: "Created a rule-based triage classifier using Python. The analyzer parses key diagnostic values—blood pressure, blood glucose, age index, and cholesterol metrics—against standardized biological ranges. It instantly catalogs patient cases into low, medium, and high-risk tiers, feeding logs directly into a secure relational database.",
    features: [
      "Diagnostic data verification script written in Python",
      "Immediate automated triage tag generation (Low/Medium/High)",
      "Clean relational database updates using SQL schemas",
      "Robust data safety validations to prevent corrupted data inputs"
    ],
    challenges: "Handling patients with overlapping risk markers (e.g., elevated blood sugar but healthy blood pressure). Solved by establishing a weighted logical scoring array that sums risk points to determine the final catalog rating.",
    results: "Enabled rapid sorting of simulated patient backlogs, achieving reliable classification with zero parsing overhead.",
    future: "Incorporate PyTorch deep neural models to discover complex health patterns and build a responsive web interface."
  },
  alumni: {
    title: "Alumni Management Platform",
    category: "Web Application / MySQL Backend",
    problem: "Colleges often struggle to keep track of graduate cohorts, manually handling event invitations, responses, and historical communication data.",
    solution: "Developed an Alumni Management portal featuring relational database structures to hold records. Created automated tracking routines for event registration, message logs, and invitation lists.",
    features: [
      "Normalised MySQL schema (up to 3NF) for secure database queries",
      "Responsive front-end dashboard built with HTML5 and CSS3 Grid layouts",
      "Dynamic data table queries for invitation lists and attendance metrics",
      "Direct communication action portal to reach out to specific cohorts"
    ],
    challenges: "Designing multi-table joins (Alumni, Events, Registrations) that perform quickly under load. Resolved by implementing database indexes and optimizing primary/foreign key connections.",
    results: "Streamlined directory lookups and participation metrics, delivering high speed for database transactions.",
    future: "Add automated email invitations using serverless workers and integrated donation portal tracking."
  }
};

const modalOverlay = document.getElementById('project-modal');
const modalContent = document.getElementById('modal-content');

window.openProjectModal = function(projectId) {
  const data = projectData[projectId];
  if (!data) return;
  
  const featuresHTML = data.features.map(f => `<li>${f}</li>`).join('');
  
  modalContent.innerHTML = `
    <span class="timeline-badge" style="margin-top:0; margin-bottom:1rem;">${data.category}</span>
    <h3 class="modal-project-title gradient-text">${data.title}</h3>
    
    <div class="modal-section">
      <h4>Problem Statement</h4>
      <p>${data.problem}</p>
    </div>
    
    <div class="modal-section">
      <h4>The Solution</h4>
      <p>${data.solution}</p>
    </div>
    
    <div class="modal-section">
      <h4>Key Features Built</h4>
      <ul>${featuresHTML}</ul>
    </div>
    
    <div class="modal-section">
      <h4>Challenges & Engineering Solutions</h4>
      <p>${data.challenges}</p>
    </div>
    
    <div class="modal-section">
      <h4>Results Achieved</h4>
      <p>${data.results}</p>
    </div>
    
    <div class="modal-section">
      <h4>Future Extensions</h4>
      <p>${data.future}</p>
    </div>
  `;
  
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // prevent bg scroll
};

window.hideProjectModal = function() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = ''; // restore scroll
};

window.closeProjectModal = function(event) {
  if (event.target === modalOverlay) {
    hideProjectModal();
  }
};

// Escape key to close modal
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalOverlay.classList.contains('active')) {
    hideProjectModal();
  }
});

// 9. Contact Form Simulation
window.handleContactSubmit = function(event) {
  event.preventDefault();
  
  const name = document.getElementById('form-name').value;
  const email = document.getElementById('form-email').value;
  const subject = document.getElementById('form-subject').value;
  const message = document.getElementById('form-message').value;
  
  if (!name || !email || !subject || !message) return;
  
  // Show toast notification
  const toast = document.getElementById('toast-message');
  toast.classList.add('active');
  
  // Clear form
  document.getElementById('contact-form').reset();
  
  // Hide toast after 4 seconds
  setTimeout(() => {
    toast.classList.remove('active');
  }, 4000);
};
