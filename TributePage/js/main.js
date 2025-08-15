// js/main.js

// Smooth scroll (used in legacy.html if needed)
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Parallax effect (only on pages with header)
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
        const scrollPosition = window.pageYOffset;
        header.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    }
});

// Expandable timeline items
function toggleExpand(element) {
    element.classList.toggle('expanded');
}

// Quote generator
const quotes = [
    "I am Iron Man.",
    "Genius, billionaire, playboy, philanthropist.",
    "Sometimes you gotta run before you can walk.",
    "If you're nothing without the suit, then you shouldn't have it.",
    "I love you 3000."
];

function generateQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote-display').textContent = `"${randomQuote}" - Tony Stark`;
}

// Lightbox for gallery
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    img.src = src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// Tab switching
function openTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-button');

    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(button => button.classList.remove('active'));

    const selectedTab = document.getElementById(tabName);
    const selectedButton = event?.currentTarget;

    if (selectedTab) selectedTab.classList.add('active');
    if (selectedButton) selectedButton.classList.add('active');
}

// Auto-play Tony Stark audio on index.html
function playTonyAudio() {
    const audio = document.getElementById('tonyAudio');
    if (audio) {
        // Mute not needed, but you can adjust volume
        audio.volume = 1; // 100% volume

        // Try to play
        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log("Tony Stark audio playing...");
                })
                .catch(error => {
                    console.warn("Audio play failed (autoplay blocked):", error);
                    // Autoplay is blocked — show a hint
                    showAudioHint();
                });
        }
    }
}
const wisdomQuotes = [
    "Genius, billionaire, playboy, philanthropist.",
    "I am Iron Man.",
    "Sometimes you gotta run before you can walk.",
    "Is it better to be feared or respected? I say, is it too much to ask for both?",
    "We have a Hulk.",
    "I told you, I don’t want to join your super-secret boy band.",
    "I’m a huge fan of the way you lose control and turn into an enormous green rage monster.",
    "Doth mother know you weareth her drapes?"
];

function generateWisdomQuote() {
    const quoteDisplay = document.getElementById('wisdom-quote-display');
    const randomIndex = Math.floor(Math.random() * wisdomQuotes.length);
    quoteDisplay.textContent = `"${wisdomQuotes[randomIndex]}"`;
    quoteDisplay.style.opacity = 0;
    quoteDisplay.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        quoteDisplay.style.opacity = 1;
    }, 100);
}

function addFanQuote() {
    const fanQuoteInput = document.getElementById('fan-quote');
    const fanQuotesContainer = document.getElementById('fan-quotes');
    const quoteText = fanQuoteInput.value.trim();

    if (quoteText) {
        const quoteElement = document.createElement('div');
        quoteElement.className = 'fan-quote-item';
        quoteElement.textContent = `"${quoteText}"`;
        fanQuotesContainer.prepend(quoteElement);
        fanQuoteInput.value = '';

        quoteElement.style.opacity = 0;
        quoteElement.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            quoteElement.style.opacity = 1;
        }, 100);
    }
}

// Show a small hint if autoplay is blocked
function showAudioHint() {
    const hint = document.createElement('div');
    hint.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: #00ff88;
        padding: 10px 15px;
        border-radius: 8px;
        font-size: 1rem;
        z-index: 1000;
        box-shadow: 0 0 10px #00ff88;
        cursor: pointer;
        font-family: Arial, sans-serif;
    `;
    hint.textContent = "🔊 Tap to hear 'I am Iron Man'";
    hint.onclick = () => {
        document.getElementById('tonyAudio').play().catch(e => alert("Play failed"));
        document.body.removeChild(hint);
    };
    document.body.appendChild(hint);
}

// Play audio when page loads
window.addEventListener('load', playTonyAudio);