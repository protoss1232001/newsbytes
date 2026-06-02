/* ==========================================================================
   NewsBytes - Main Application Script
   ========================================================================== */

// 1. Core Data Structures: News & Glossary
const NEWS_DATA = [
  {
    id: "space-jwst",
    category: "space-universe",
    categoryLabel: "Space & Universe",
    title: "The James Webb Telescope Spies a 'Mega-Earth'",
    readTime: "3 min read",
    image: "assets/space.png",
    summary: "Scientists using the super-powered James Webb Space Telescope have discovered a giant rocky planet 60 light-years away. This planet, named Target J231, is twice as big as Earth and contains signs of water vapor in its air!",
    fullText: "The James Webb Space Telescope (JWST) has made an exciting discovery: a huge rocky planet called an <span class='vocab-link' data-word='exoplanet'>exoplanet</span> orbiting a distant star. Astronomers call Target J231 a 'Mega-Earth' because it is twice the physical size of Earth and much heavier. What is even more surprising is the telescope's sensor readings. By analyzing the starlight filtering through the planet's sky, JWST found clues of water vapor, carbon dioxide, and maybe even oxygen. Scientists are thrilled because these chemical profiles could mean the planet is warm enough and has the right <span class='vocab-link' data-word='atmosphere'>atmosphere</span> to support liquid water on its surface. However, don't pack your bags just yet! Target J231 is located 60 light-years away (about 360 trillion miles), meaning it would take a rocket millions of years to reach it. For now, scientists will continue to study it from afar to see if it could really host alien life.",
    vocab: ["exoplanet", "atmosphere"],
    quiz: {
      question: "Why do scientists call Target J231 a 'Mega-Earth'?",
      options: [
        { text: "Because it is twice the size of Earth and rocky", correct: true },
        { text: "Because it is covered in massive oceans of water", correct: false },
        { text: "Because it has giant aliens living on it", correct: false }
      ],
      explanation: "Target J231 is a 'Mega-Earth' because it is a rocky planet with a physical size double that of Earth!"
    }
  },
  {
    id: "environment-coral",
    category: "planet-earth",
    categoryLabel: "Planet Earth",
    title: "How Corals Are Getting 'Sunscreen' to Survive Warm Oceans",
    readTime: "2 min read",
    image: "assets/coral.png",
    summary: "Ocean scientists have developed a new, reef-safe glowing layer that protects coral reefs from underwater heat waves. This 'super-sunscreen' helps prevent coral bleaching and saves marine wildlife.",
    fullText: "Our planet's beautiful coral reefs are in danger because of rising ocean temperatures. When water gets too warm, corals get stressed and kick out the tiny colorful algae that live inside them. This causes the corals to turn completely white, a dangerous event called coral <span class='vocab-link' data-word='bleaching'>bleaching</span>. Without algae, corals can starve and die, which harms fish and sea turtles that rely on them. To solve this, scientists have created an organic, biodegradable shield that acts like 'sunscreen' for corals. This shield is made from natural starches and safe minerals. It forms a microscopic protective barrier on the coral that reflects harmful heat rays while still letting in good light for energy. When sprayed on test reefs, the sunscreen cut bleaching rates by 50%! Scientists hope this <span class='vocab-link' data-word='conservation'>conservation</span> effort will give reefs time to heal as we work to cool the planet down.",
    vocab: ["bleaching", "conservation"],
    quiz: {
      question: "What happens when corals undergo bleaching?",
      options: [
        { text: "They grow twice as fast and turn neon green", correct: false },
        { text: "They eject algae, turn white, and risk starving", correct: true },
        { text: "They dissolve into sand instantly", correct: false }
      ],
      explanation: "Coral bleaching happens when stressed corals eject their colorful algae, turning white and losing their main food source."
    }
  },
  {
    id: "tech-robot",
    category: "science-tech",
    categoryLabel: "Science & Tech",
    title: "A Day in the Life of a Sidewalk Delivery Robot",
    readTime: "2 min read",
    image: "assets/robot.png",
    summary: "Autonomous delivery robots are taking over city sidewalks, transporting groceries and packages safely using lasers, cameras, and clever algorithms.",
    fullText: "If you live in a big city, you might have shared the sidewalk with a cooler-sized robot on wheels. These are <span class='vocab-link' data-word='autonomous'>autonomous</span> delivery robots. But how do they navigate busy streets without hitting dogs, fire hydrants, or people? The robots use a technology called LiDAR, which shoots invisible laser beams to measure distances, alongside multiple cameras that act as eyes. A central computer processes these images using artificial intelligence <span class='vocab-link' data-word='algorithms'>algorithms</span> to detect stoplights, crosswalks, and moving obstacles. If a toddler runs in front of it, the robot instantly stops. It travels at a safe walking speed of 4 miles per hour and locks its container until it reaches the customer's door. The customer then unlocks it with their phone. While some worry these robots clutter sidewalks, they help reduce traffic and air pollution from delivery trucks.",
    vocab: ["autonomous", "algorithms"],
    quiz: {
      question: "How do delivery robots measure distances to avoid obstacles?",
      options: [
        { text: "By using laser beams (LiDAR) and cameras", correct: true },
        { text: "By honking their horns and listening to the echo", correct: false },
        { text: "By asking human pedestrians for directions", correct: false }
      ],
      explanation: "Robots use LiDAR lasers and cameras to scan their surroundings and create an instant 3D map of obstacles."
    }
  }
];

const VOCAB_DICT = {
  exoplanet: {
    word: "Exoplanet",
    pronounce: "/ˈek.soʊ.plæn.ɪt/",
    pos: "noun",
    def: "A planet that orbits a star outside of our own solar system.",
    context: "orbiting a distant star. Astronomers call Target J231 a 'Mega-Earth'..."
  },
  atmosphere: {
    word: "Atmosphere",
    pronounce: "/ˈæt.məs.fɪr/",
    pos: "noun",
    def: "The layer of gases surrounding a planet, held in place by gravity.",
    context: "has the right atmosphere to support water on its surface..."
  },
  bleaching: {
    word: "Bleaching",
    pronounce: "/ˈbliː.tʃɪŋ/",
    pos: "noun/verb",
    def: "A process where corals turn white and weaken because the water is too warm.",
    context: "This causes the corals to turn completely white, a dangerous event called coral bleaching."
  },
  conservation: {
    word: "Conservation",
    pronounce: "/ˌkɑːn.sɚˈveɪ.ʃən/",
    pos: "noun",
    def: "The careful protection and preservation of nature, wildlife, and resources.",
    context: "Scientists hope this conservation effort will give reefs time to heal..."
  },
  autonomous: {
    word: "Autonomous",
    pronounce: "/ɑːˈtɑː.nə.məs/",
    pos: "adjective",
    def: "Operating independently or self-driving, without needing direct human control.",
    context: "If you live in a big city, you might have shared the sidewalk with these autonomous delivery robots."
  },
  algorithms: {
    word: "Algorithms",
    pronounce: "/ˈæl.ɡə.rɪ.ðəmz/",
    pos: "noun",
    def: "A step-by-step set of rules or instructions followed by a computer to solve a problem.",
    context: "A central computer processes these images using artificial intelligence algorithms..."
  },
  biodiversity: {
    word: "Biodiversity",
    pronounce: "/ˌbaɪ.oʊ.dɪˈvɜːr.sə.ṭi/",
    pos: "noun",
    def: "The variety of all living things, like plants, animals, and bugs, sharing an ecosystem.",
    context: "Protecting the rainforest is important because it has a lot of biodiversity."
  },
  infrastructure: {
    word: "Infrastructure",
    pronounce: "/ˈɪn.frə.strʌk.tʃɚ/",
    pos: "noun",
    def: "The basic systems and structures that a city needs to run, like roads, power lines, and bridges.",
    context: "Developing sustainable infrastructure helps reduce city carbon emissions."
  },
  debris: {
    word: "Debris",
    pronounce: "/dəˈbriː/",
    pos: "noun",
    def: "Scattered pieces of waste, trash, or remains of something that has been destroyed.",
    context: "Cleaning up space debris is crucial to prevent satellite collisions."
  }
};

const TRIVIA_POOL = [
  {
    q: "What telescope took the deepest infrared image of the universe?",
    opts: [
      { text: "Hubble Telescope", correct: false },
      { text: "James Webb Telescope", correct: true },
      { text: "Kepler Telescope", correct: false }
    ],
    feedback: "Correct! The James Webb Space Telescope uses infrared cameras to peek past space dust!"
  },
  {
    q: "Why do corals turn white during bleaching?",
    opts: [
      { text: "They get covered in ocean snow", correct: false },
      { text: "They kick out their tiny colorful algae", correct: true },
      { text: "The sun bleaches their shell like paint", correct: false }
    ],
    feedback: "Correct! When corals get too hot, they kick out their helper algae, which turns them white."
  },
  {
    q: "What sensor does a delivery robot use to shoot lasers and detect objects?",
    opts: [
      { text: "LiDAR", correct: true },
      { text: "Sonar", correct: false },
      { text: "Radio waves", correct: false }
    ],
    feedback: "Correct! LiDAR shoots laser beams to create a map of obstacles in real-time."
  }
];

// 2. Client-Side News Simplifier Translation Database
const SIMPLIFICATION_RULES = [
  { regex: /utilize|utilizing/gi, replacement: "use" },
  { regex: /anomalous/gi, replacement: "unusual" },
  { regex: /spectrographic atmospheric chemical profiles/gi, replacement: "gases detected in the air" },
  { regex: /habitable thresholds/gi, replacement: "conditions where life can survive" },
  { regex: /exoplanet/gi, replacement: "planet outside our solar system" },
  { regex: /spectrographic|spectrograph/gi, replacement: "light-analyzing" },
  { regex: /infrastructure/gi, replacement: "city systems (like roads and power)" },
  { regex: /consequence|consequences/gi, replacement: "result" },
  { regex: /biodiversity/gi, replacement: "variety of plants and animals" },
  { regex: /subsequent/gi, replacement: "next" },
  { regex: /implement|implementing/gi, replacement: "start" },
  { regex: /terminate|terminating/gi, replacement: "stop" },
  { regex: /assistance/gi, replacement: "help" },
  { regex: /sufficient/gi, replacement: "enough" },
  { regex: /approximately/gi, replacement: "about" },
  { regex: /biodegradable/gi, replacement: "naturally dissolving" },
  { regex: /chlorophyll/gi, replacement: "green plant cells that capture sunlight" },
  { regex: /fluctuate|fluctuating/gi, replacement: "go up and down" },
  { regex: /accelerate|accelerated/gi, replacement: "speed up" },
  { regex: /catastrophic/gi, replacement: "terrible" },
  { regex: /preliminary/gi, replacement: "first" },
  { regex: /unprecedented/gi, replacement: "never seen before" }
];

// Word Bank terms to look up during simplify analysis
const DETECTABLE_VOCAB = ["exoplanet", "atmosphere", "bleaching", "conservation", "autonomous", "algorithms", "biodiversity", "infrastructure", "debris"];

// 3. Audio & Voice Reader Setup
let speechUtterance = null;
let activeAudioButton = null;

function speakText(text, buttonElement) {
  if ('speechSynthesis' in window) {
    // If already playing, stop it
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      if (activeAudioButton) {
        activeAudioButton.classList.remove('playing');
        activeAudioButton.querySelector('span').textContent = "Listen";
      }
      
      // If we clicked the same button, toggle to off and return
      if (activeAudioButton === buttonElement) {
        activeAudioButton = null;
        return;
      }
    }

    // Set up new speech
    // Filter HTML tags out of text
    const cleanText = text.replace(/<[^>]*>/g, "");
    speechUtterance = new SpeechSynthesisUtterance(cleanText);
    
    // Choose a friendly English voice if available
    const voices = window.speechSynthesis.getVoices();
    const naturalVoice = voices.find(voice => voice.lang.startsWith('en') && (voice.name.includes('Natural') || voice.name.includes('Google') || voice.name.includes('Samantha')));
    if (naturalVoice) {
      speechUtterance.voice = naturalVoice;
    }
    
    speechUtterance.rate = 0.95; // Slightly slower for comprehension
    speechUtterance.pitch = 1.05; // Slightly friendlier pitch

    activeAudioButton = buttonElement;
    activeAudioButton.classList.add('playing');
    activeAudioButton.querySelector('span').textContent = "Playing...";

    speechUtterance.onend = () => {
      activeAudioButton.classList.remove('playing');
      activeAudioButton.querySelector('span').textContent = "Listen";
      activeAudioButton = null;
    };

    speechUtterance.onerror = () => {
      activeAudioButton.classList.remove('playing');
      activeAudioButton.querySelector('span').textContent = "Listen";
      activeAudioButton = null;
    };

    window.speechSynthesis.speak(speechUtterance);
  } else {
    alert("Audio speech synthesis is not supported in this browser. Try Chrome, Safari, or Edge!");
  }
}

// 4. Custom Confetti Animation Engine
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiActive = false;
let confettiParticles = [];
const confettiColors = ['#7c3aed', '#06b6d4', '#10b981', '#ff7a59', '#f59e0b', '#ec4899'];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height - 20;
    this.size = Math.random() * 8 + 6;
    this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    this.speedY = Math.random() * 3 + 2;
    this.speedX = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 4 - 2;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;
    
    // Reset particles if they fall off screen
    if (this.y > canvas.height) {
      if (confettiActive) {
        this.y = -20;
        this.x = Math.random() * canvas.width;
        this.speedY = Math.random() * 3 + 2;
      }
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x + this.size / 2, this.y + this.size / 2);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

function triggerConfetti() {
  confettiActive = true;
  confettiParticles = [];
  for (let i = 0; i < 100; i++) {
    confettiParticles.push(new ConfettiParticle());
  }

  // Animation Loop
  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeCount = 0;

    confettiParticles.forEach(p => {
      p.update();
      p.draw();
      if (p.y < canvas.height || confettiActive) {
        activeCount++;
      }
    });

    if (activeCount > 0) {
      requestAnimationFrame(animateConfetti);
    }
  }

  animateConfetti();

  // Shut down generation after 3.5 seconds
  setTimeout(() => {
    confettiActive = false;
  }, 3500);
}

// 5. Global Modals (Vocabulary Glossary & Free Hosting Info)
const vocabModal = document.getElementById('vocab-modal');
const hostingModal = document.getElementById('hosting-modal');

function openVocabModal(wordKey) {
  const data = VOCAB_DICT[wordKey.toLowerCase()];
  if (!data) return;

  document.getElementById('modal-word-title').textContent = data.word;
  document.getElementById('modal-word-pronounce').textContent = data.pronounce;
  document.getElementById('modal-word-pos').textContent = data.pos;
  document.getElementById('modal-word-def').textContent = data.def;
  document.getElementById('modal-word-context').textContent = `"${data.context}"`;

  const speakBtn = document.getElementById('modal-speak-btn');
  // Remove existing listeners
  const newSpeakBtn = speakBtn.cloneNode(true);
  speakBtn.replaceWith(newSpeakBtn);

  newSpeakBtn.addEventListener('click', () => {
    speakText(data.word, newSpeakBtn);
  });

  vocabModal.classList.add('active');
  vocabModal.classList.remove('hidden');
  vocabModal.setAttribute('aria-hidden', 'false');
}

function closeVocabModal() {
  vocabModal.classList.remove('active');
  setTimeout(() => vocabModal.classList.add('hidden'), 300);
  vocabModal.setAttribute('aria-hidden', 'true');
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function openHostingModal() {
  hostingModal.classList.add('active');
  hostingModal.classList.remove('hidden');
  hostingModal.setAttribute('aria-hidden', 'false');
}

function closeHostingModal() {
  hostingModal.classList.remove('active');
  setTimeout(() => hostingModal.classList.add('hidden'), 300);
  hostingModal.setAttribute('aria-hidden', 'true');
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === vocabModal) closeVocabModal();
  if (e.target === hostingModal) closeHostingModal();
});

// Event Listeners for modals
document.getElementById('close-vocab-btn').addEventListener('click', closeVocabModal);
document.getElementById('close-hosting-btn').addEventListener('click', closeHostingModal);
document.getElementById('close-hosting-footer-btn').addEventListener('click', closeHostingModal);
document.getElementById('open-hosting-modal').addEventListener('click', openHostingModal);

// 6. Navigation Tabs Switcher
const tabs = document.querySelectorAll('.nav-tab');
const views = document.querySelectorAll('.tab-view');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.getAttribute('data-tab');
    
    // Stop speaking audio when changing views
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (activeAudioButton) {
      activeAudioButton.classList.remove('playing');
      activeAudioButton.querySelector('span').textContent = "Listen";
      activeAudioButton = null;
    }

    tabs.forEach(t => t.classList.remove('active'));
    views.forEach(v => v.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(`view-${targetTab}`).classList.add('active');

    // Run setup for Tab 3 if selected
    if (targetTab === 'games') {
      initializeGamesTab();
    }
  });
});

// 7. Light/Dark Mode Switcher
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Load preferred theme
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// 8. Daily News Feed Renderer
const feedContainer = document.getElementById('news-feed-container');

function renderNewsFeed() {
  feedContainer.innerHTML = ""; // Clear loader

  NEWS_DATA.forEach(article => {
    const card = document.createElement('article');
    card.className = "glass-card news-card";
    card.id = `card-${article.id}`;

    card.innerHTML = `
      <div class="news-image-wrapper">
        <img class="news-card-image" src="${article.image}" alt="${article.title}">
        <span class="news-card-badge ${article.category}">${article.categoryLabel}</span>
        <span class="news-card-readtime">${article.readTime}</span>
      </div>
      <div class="news-card-content">
        <h2 class="news-card-title">${article.title}</h2>
        <div class="news-card-text">
          <p>${article.fullText}</p>
        </div>
        <div class="news-card-actions">
          <button class="icon-btn audio-btn" data-article-id="${article.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>Listen</span>
          </button>
          <button class="icon-btn quiz-toggle-btn" data-article-id="${article.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
            Take Comprehension Quiz
          </button>
        </div>
        
        <!-- Interactive Inline Quiz Container -->
        <div class="inline-quiz-box hidden" id="quiz-box-${article.id}">
          <div class="quiz-header">
            <span class="quiz-title">Quiz Challenge!</span>
            <span class="quiz-score-indicator">1 Question</span>
          </div>
          <p class="quiz-q-body">${article.quiz.question}</p>
          <div class="quiz-opts-grid">
            ${article.quiz.options.map((opt, index) => `
              <button class="quiz-opt-btn" data-correct="${opt.correct}" data-index="${index}">${opt.text}</button>
            `).join('')}
          </div>
          <div class="quiz-feedback hidden" id="quiz-feedback-${article.id}">
            <span class="feedback-icon-placeholder">✨</span>
            <p class="quiz-feedback-text">${article.quiz.explanation}</p>
          </div>
        </div>
      </div>
    `;

    feedContainer.appendChild(card);
  });

  // Attach event listeners to newly generated vocabulary terms
  attachVocabClickListeners();

  // Attach listen audio actions
  document.querySelectorAll('.audio-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const articleId = btn.getAttribute('data-article-id');
      const article = NEWS_DATA.find(a => a.id === articleId);
      if (article) {
        // Strip vocabulary spans so speech reads it cleanly
        speakText(article.summary, btn);
      }
    });
  });

  // Attach inline quiz toggles
  document.querySelectorAll('.quiz-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const articleId = btn.getAttribute('data-article-id');
      const quizBox = document.getElementById(`quiz-box-${articleId}`);
      quizBox.classList.toggle('hidden');
    });
  });

  // Attach inline quiz options answers click
  document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const buttons = parent.querySelectorAll('.quiz-opt-btn');
      const isCorrect = btn.getAttribute('data-correct') === "true";
      const quizBox = parent.parentElement;
      const articleId = quizBox.id.replace('quiz-box-', '');
      const feedback = document.getElementById(`quiz-feedback-${articleId}`);

      // Disable all buttons in this quiz block
      buttons.forEach(b => b.disabled = true);

      if (isCorrect) {
        btn.classList.add('correct');
        feedback.querySelector('.feedback-icon-placeholder').textContent = "🎉 Correct!";
        feedback.classList.remove('hidden');
        triggerConfetti();
      } else {
        btn.classList.add('incorrect');
        // Find correct button and highlight it
        buttons.forEach(b => {
          if (b.getAttribute('data-correct') === "true") b.classList.add('correct');
        });
        feedback.querySelector('.feedback-icon-placeholder').textContent = "💡 Tip:";
        feedback.classList.remove('hidden');
      }
    });
  });
}

function attachVocabClickListeners() {
  document.querySelectorAll('.vocab-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const wordKey = link.getAttribute('data-word');
      openVocabModal(wordKey);
    });
  });
}

// 9. Right Sidebar Trivia Widget Engine
const triviaQ = document.getElementById('trivia-q');
const triviaOpts = document.getElementById('trivia-opts');
const triviaFeed = document.getElementById('trivia-feed');
let activeTriviaIndex = 0;

function setupSidebarTrivia() {
  triviaFeed.classList.add('hidden');
  const trivia = TRIVIA_POOL[activeTriviaIndex];
  triviaQ.textContent = trivia.q;
  triviaOpts.innerHTML = "";

  trivia.opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = "trivia-opt-btn";
    btn.textContent = opt.text;
    btn.setAttribute('data-correct', opt.correct);
    btn.addEventListener('click', () => handleTriviaAnswer(btn, opt.correct, trivia.feedback));
    triviaOpts.appendChild(btn);
  });
}

function handleTriviaAnswer(button, isCorrect, feedbackText) {
  const buttons = triviaOpts.querySelectorAll('.trivia-opt-btn');
  buttons.forEach(b => b.disabled = true);

  if (isCorrect) {
    button.classList.add('correct');
    triviaFeed.querySelector('.feedback-icon').textContent = "🎉";
    triviaFeed.querySelector('.feedback-text').textContent = feedbackText;
    triviaFeed.className = "trivia-feedback";
    triggerConfetti();
  } else {
    button.classList.add('incorrect');
    buttons.forEach(b => {
      if (b.getAttribute('data-correct') === "true") b.classList.add('correct');
    });
    triviaFeed.querySelector('.feedback-icon').textContent = "💡";
    triviaFeed.querySelector('.feedback-text').textContent = feedbackText;
    triviaFeed.className = "trivia-feedback";
  }

  // Load next trivia question after 6 seconds
  setTimeout(() => {
    activeTriviaIndex = (activeTriviaIndex + 1) % TRIVIA_POOL.length;
    setupSidebarTrivia();
  }, 6000);
}

// Setup Word of Day pronunciation trigger
document.getElementById('speak-word').addEventListener('click', (e) => {
  const word = document.getElementById('daily-word').textContent;
  speakText(word, e.currentTarget);
});

// 10. Tab 2: Client-Side News Simplifier Logic
const simplifyBtn = document.getElementById('simplify-action-btn');
const inputTextArea = document.getElementById('news-input-text');
const outputBox = document.getElementById('simplifier-output-box');
const resultsPane = document.getElementById('simplifier-results');
const loadingPane = document.getElementById('simplifier-loading');

simplifyBtn.addEventListener('click', () => {
  const text = inputTextArea.value.trim();
  if (!text) {
    alert("Please paste some news text first!");
    return;
  }

  // Show loading
  outputBox.querySelector('.empty-state')?.classList.add('hidden');
  resultsPane.classList.add('hidden');
  loadingPane.classList.remove('hidden');

  setTimeout(() => {
    // Generate simplified version client-side using simplification rule maps
    let simplifiedText = text;

    // Apply translation rules
    SIMPLIFICATION_RULES.forEach(rule => {
      simplifiedText = simplifiedText.replace(rule.regex, rule.replacement);
    });

    // Make sentences shorter (break long semicolons/conjunctions)
    simplifiedText = simplifiedText.replace(/;\s+/g, ". ");
    
    // Split text into lines/paragraphs
    const originalSentences = text.split(/[.!?]+\s+/).filter(s => s.length > 5);
    const simplifiedSentences = simplifiedText.split(/[.!?]+\s+/).filter(s => s.length > 5);

    // Create a TL;DR sentence
    const tldr = simplifiedSentences.length > 0 
      ? `Astronomers or researchers have discovered key updates regarding this event, helping us understand our environment or technology better.`
      : "Summary of the article.";

    // Extrapolate bullet points
    const bullets = [];
    if (simplifiedSentences.length > 0) bullets.push(simplifiedSentences[0] + ".");
    if (simplifiedSentences.length > 2) bullets.push(simplifiedSentences[2] + ".");
    if (simplifiedSentences.length > 4) bullets.push(simplifiedSentences[4] + ".");
    if (bullets.length === 0) bullets.push("The text was processed and converted successfully.");

    // Detect matched vocab words
    const detectedVocab = [];
    DETECTABLE_VOCAB.forEach(v => {
      const reg = new RegExp(`\\b${v}\\b`, "i");
      if (text.match(reg)) {
        detectedVocab.push(v);
      }
    });

    // Format output HTML for display
    document.getElementById('tldr-text').textContent = originalSentences.length > 0 ? (simplifiedSentences[0] + ".") : tldr;
    document.getElementById('simplified-main-text').textContent = simplifiedText;

    const bulletsList = document.getElementById('key-points-list');
    bulletsList.innerHTML = "";
    bullets.forEach(b => {
      const li = document.createElement('li');
      li.textContent = b;
      bulletsList.appendChild(li);
    });

    const vocabGrid = document.getElementById('vocab-grid');
    vocabGrid.innerHTML = "";
    if (detectedVocab.length > 0) {
      detectedVocab.forEach(v => {
        const item = VOCAB_DICT[v];
        const vBox = document.createElement('div');
        vBox.className = "vocab-item";
        vBox.innerHTML = `
          <span class="vocab-item-word">${item.word} (${item.pos})</span>
          <span class="vocab-item-def">${item.def}</span>
        `;
        vocabGrid.appendChild(vBox);
      });
      document.querySelector('.vocabulary-box').classList.remove('hidden');
    } else {
      document.querySelector('.vocabulary-box').classList.add('hidden');
    }

    // Hide loader, show results
    loadingPane.classList.add('hidden');
    resultsPane.classList.remove('hidden');
  }, 1200); // Simulated processing duration
});

// 11. Tab 3: Learn & Play Games Suite (Comprehension & Vocabulary Matcher)
let gameWords = [];
let selectedWordBtn = null;
let selectedDefBtn = null;
let matchesCount = 0;

function initializeGamesTab() {
  setupVocabMatcher();
  setupMegaQuiz();
}

// Interactive Vocabulary Matcher Game
function setupVocabMatcher() {
  const matcherBoard = document.getElementById('matcher-game');
  const statusBar = document.getElementById('matcher-status');
  statusBar.classList.add('hidden');
  matcherBoard.innerHTML = "";
  matchesCount = 0;
  selectedWordBtn = null;
  selectedDefBtn = null;

  // Pick 4 random words from VOCAB_DICT
  const keys = Object.keys(VOCAB_DICT);
  const shuffledKeys = keys.sort(() => 0.5 - Math.random()).slice(0, 4);
  
  gameWords = shuffledKeys.map(k => VOCAB_DICT[k]);

  // Create columns elements
  const container = document.createElement('div');
  container.className = "matcher-interactive-board";

  const wordsCol = document.createElement('div');
  wordsCol.className = "matcher-options-col";
  
  const defsCol = document.createElement('div');
  defsCol.className = "matcher-options-col";

  // Shuffle definitions separately
  const shuffledDefs = [...gameWords].sort(() => 0.5 - Math.random());

  gameWords.forEach(item => {
    const btn = document.createElement('button');
    btn.className = "matcher-btn word-option";
    btn.textContent = item.word;
    btn.setAttribute('data-word', item.word);
    btn.addEventListener('click', () => selectWord(btn));
    wordsCol.appendChild(btn);
  });

  shuffledDefs.forEach(item => {
    const btn = document.createElement('button');
    btn.className = "matcher-btn def-option";
    btn.textContent = item.def;
    btn.setAttribute('data-matches', item.word);
    btn.addEventListener('click', () => selectDefinition(btn));
    defsCol.appendChild(btn);
  });

  container.appendChild(wordsCol);
  container.appendChild(defsCol);
  matcherBoard.appendChild(container);
}

function selectWord(button) {
  if (button.classList.contains('matched')) return;

  const col = button.parentElement;
  col.querySelectorAll('.word-option').forEach(b => b.classList.remove('selected'));
  
  button.classList.add('selected');
  selectedWordBtn = button;

  checkMatcherMatch();
}

function selectDefinition(button) {
  if (button.classList.contains('matched')) return;

  const col = button.parentElement;
  col.querySelectorAll('.def-option').forEach(b => b.classList.remove('selected'));
  
  button.classList.add('selected');
  selectedDefBtn = button;

  checkMatcherMatch();
}

function checkMatcherMatch() {
  if (selectedWordBtn && selectedDefBtn) {
    const wordVal = selectedWordBtn.getAttribute('data-word');
    const matchesVal = selectedDefBtn.getAttribute('data-matches');

    if (wordVal === matchesVal) {
      // Correct Match!
      selectedWordBtn.className = "matcher-btn word-option matched";
      selectedDefBtn.className = "matcher-btn def-option matched";
      
      selectedWordBtn = null;
      selectedDefBtn = null;
      matchesCount++;

      if (matchesCount === 4) {
        // Game Completed!
        document.getElementById('matcher-feedback').textContent = "🎉 Amazing! You matched all definitions correctly!";
        document.getElementById('matcher-status').classList.remove('hidden');
        triggerConfetti();
      }
    } else {
      // Incorrect Match
      const wBtn = selectedWordBtn;
      const dBtn = selectedDefBtn;
      wBtn.style.borderColor = 'var(--error)';
      dBtn.style.borderColor = 'var(--error)';

      setTimeout(() => {
        wBtn.classList.remove('selected');
        dBtn.classList.remove('selected');
        wBtn.style.borderColor = 'var(--card-border)';
        dBtn.style.borderColor = 'var(--card-border)';
      }, 800);

      selectedWordBtn = null;
      selectedDefBtn = null;
    }
  }
}

document.getElementById('reset-matcher-btn').addEventListener('click', setupVocabMatcher);

// Mega Quiz Engine
let quizIndex = 0;
let quizScoreValue = 0;

const quizStartScreen = document.getElementById('quiz-start');
const quizQuestionScreen = document.getElementById('quiz-q-screen');
const quizResultsScreen = document.getElementById('quiz-results');
const quizProgressFill = document.getElementById('quiz-progress-fill');
const quizQNum = document.getElementById('quiz-q-num');
const quizQText = document.getElementById('quiz-q-text');
const quizOptionsContainer = document.getElementById('quiz-options-container');

function setupMegaQuiz() {
  quizStartScreen.classList.remove('hidden');
  quizQuestionScreen.classList.add('hidden');
  quizResultsScreen.classList.add('hidden');
  quizIndex = 0;
  quizScoreValue = 0;
}

document.getElementById('start-mega-quiz').addEventListener('click', startQuizPlay);
document.getElementById('retry-mega-quiz').addEventListener('click', setupMegaQuiz);

function startQuizPlay() {
  quizStartScreen.classList.add('hidden');
  quizQuestionScreen.classList.remove('hidden');
  loadQuizQuestion();
}

function loadQuizQuestion() {
  const quizData = NEWS_DATA[quizIndex].quiz;
  const progressPercent = (quizIndex / NEWS_DATA.length) * 100;
  
  quizProgressFill.style.width = `${progressPercent}%`;
  quizQNum.textContent = `Question ${quizIndex + 1} of ${NEWS_DATA.length}`;
  quizQText.textContent = quizData.question;
  quizOptionsContainer.innerHTML = "";

  quizData.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = "quiz-opt-btn";
    btn.textContent = opt.text;
    btn.setAttribute('data-correct', opt.correct);
    btn.addEventListener('click', () => selectMegaQuizOption(btn, opt.correct));
    quizOptionsContainer.appendChild(btn);
  });
}

function selectMegaQuizOption(button, isCorrect) {
  const buttons = quizOptionsContainer.querySelectorAll('.quiz-opt-btn');
  buttons.forEach(b => b.disabled = true);

  if (isCorrect) {
    button.classList.add('correct');
    quizScoreValue++;
    triggerConfetti();
  } else {
    button.classList.add('incorrect');
    buttons.forEach(b => {
      if (b.getAttribute('data-correct') === "true") b.classList.add('correct');
    });
  }

  // Load next question or show results
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < NEWS_DATA.length) {
      loadQuizQuestion();
    } else {
      showMegaQuizResults();
    }
  }, 2000);
}

function showMegaQuizResults() {
  quizProgressFill.style.width = "100%";
  quizQuestionScreen.classList.add('hidden');
  quizResultsScreen.classList.remove('hidden');

  document.getElementById('quiz-score').textContent = `${quizScoreValue}/${NEWS_DATA.length}`;
  const label = document.getElementById('quiz-feedback-label');
  const details = document.getElementById('quiz-results-summary');

  if (quizScoreValue === NEWS_DATA.length) {
    label.textContent = "🏆 Master of News!";
    details.textContent = "You read every news summary perfectly. Excellent reading comprehension skills!";
  } else if (quizScoreValue >= 2) {
    label.textContent = "🎉 Awesome Job!";
    details.textContent = "You did great! Just a couple tiny details missed. Keep up the good reading!";
  } else {
    label.textContent = "📚 Keep Learning!";
    details.textContent = "Try going back to the Daily Feed to read the articles again, then give it another shot!";
  }
}

// 12. App Initialization
window.addEventListener('DOMContentLoaded', () => {
  renderNewsFeed();
  setupSidebarTrivia();
});
