document.addEventListener('DOMContentLoaded', () => {
    // Typing effect
    const text = "You are my everything, the love of my life. I cherish every moment with you.";
    let i = 0;
    const typingText = document.getElementById('typing-text');
    function typeWriter() {
        if (i < text.length) {
            typingText.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    typeWriter();

    // Music player
    const playButton = document.getElementById('play-music');
    const audio = document.getElementById('love-song');
    playButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playButton.textContent = 'Pause Our Song ❤️';
        } else {
            audio.pause();
            playButton.textContent = 'Play Our Song ❤️';
        }
    });

    // Countdown to December 9, 2025
    const specialDate = new Date('2025-12-09T00:00:00');
    const countdownTimer = document.getElementById('countdown-timer');
    function updateCountdown() {
        const now = new Date();
        const difference = specialDate - now;
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            countdownTimer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        } else {
            countdownTimer.innerHTML = 'Happy Special Day! ❤️';
        }
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // Slideshow
    let slideIndex = 0;
    const slides = document.getElementsByClassName('slide');
    function showSlides() {
        for (let j = 0; j < slides.length; j++) {
            slides[j].style.display = 'none';
        }
        slideIndex++;
        if (slideIndex > slides.length) { slideIndex = 1 }
        slides[slideIndex - 1].style.display = 'block';
        setTimeout(showSlides, 3000);
    }
    showSlides();

    // Messages
    const messages = [
        'You make my heart skip a beat every time I see you.',
        'Our love is like a fine wine, it gets better with time.',
        'I am so grateful to have you in my life.'
    ];
    const messageList = document.getElementById('message-list');
    function displayMessages() {
        messageList.innerHTML = '';
        messages.forEach(msg => {
            const div = document.createElement('div');
            div.classList.add('message');
            div.textContent = msg;
            messageList.appendChild(div);
        });
    }
    displayMessages();

    const addMessageBtn = document.getElementById('add-message');
    addMessageBtn.addEventListener('click', () => {
        const newMsg = prompt('Enter a new love message:');
        if (newMsg) {
            messages.push(newMsg);
            displayMessages();
        }
    });

    // Contact form (fake submission)
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Your message has been sent with love! ❤️');
        form.reset();
    });

    // Parallax effect
    window.addEventListener('scroll', () => {
        const parallaxSections = document.querySelectorAll('.parallax');
        parallaxSections.forEach(section => {
            const scrollPosition = window.pageYOffset;
            section.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
        });
    });
});