document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('gift-box');
    const interactiveRibbon = document.getElementById('interactive-ribbon');
    const contentScreen = document.getElementById('content-screen');
    const initialScreen = document.getElementById('initial-screen');
    const birthdayReveal = document.getElementById('birthday-reveal');
    const birthdayTune = document.getElementById('birthday-tune');
    const cakeCandle = document.getElementById('cake-and-candle');
    
    let confettiCount = 0;

    // --- Confetti Function (Simple, Black/White) ---
    function launchConfetti() {
        // You would typically use a library like 'confetti.js' here. 
        // For a simple custom effect:
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = (Math.random() > 0.5) ? 'white' : 'black';
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = confetti.style.width;
            confetti.style.position = 'absolute';
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.top = `${Math.random() * -100}px`;
            confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
            document.body.appendChild(confetti);
        }
        // Add a basic CSS animation for 'confetti-fall' to your style.css
    }

    // --- 🎁 Gift Box Opening ---
    interactiveRibbon.addEventListener('click', () => {
        // 1. Open the Gift Box
        giftBox.classList.add('gift-opened');
        interactiveRibbon.style.opacity = '0';
        
        // 2. Play Music and Launch Confetti
        birthdayTune.play();
        launchConfetti();

        // 3. Reveal the Happy Birthday Logo
        setTimeout(() => {
            birthdayReveal.classList.add('birthday-revealed');
        }, 500); // Wait for the box animation to start

        // 4. Unlock Scroll and Fade In Content
        setTimeout(() => {
            // Remove the initial screen's V-H lock (allowing scroll)
            initialScreen.style.height = 'auto'; 
            initialScreen.style.overflow = 'visible';

            // Make the scrollable content visible
            contentScreen.classList.remove('hidden-content');
            contentScreen.classList.add('revealed');
            
            // Scroll down to the content
            window.scrollTo({
                top: contentScreen.offsetTop,
                behavior: 'smooth'
            });

            // Optional: Hide the initial screen elements after transition
            giftBox.style.display = 'none';
        }, 3000); // Give time for music and logo animation
    });

    // --- 🎂 Candle Blow Animation ---
    cakeCandle.addEventListener('click', () => {
        confettiCount++;
        const candleFlame = document.getElementById('candle-flame');
        
        // Toggle the flame off (blow effect)
        candleFlame.classList.add('candle-out');
        
        // Mini confetti pop (re-use the function but maybe with fewer pieces)
        launchConfetti(); 
        
        // Re-light the candle after a short time
        setTimeout(() => {
            candleFlame.classList.remove('candle-out');
        }, 500);
        
        if (confettiCount > 3) {
            alert("Your wish has been heard! 😊");
        }
    });

});