document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    const typedTextSpan = document.getElementById('typed-text');
    if (typedTextSpan) {
        const textArray = ["Securing the Digital Future", "Cybersecurity Student", "Ethical Hacker in Training"];
        const typingSpeed = 75;
        const erasingSpeed = 40;
        const newTextDelay = 2000;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingSpeed);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingSpeed);
            } else {
                textArrayIndex = (textArrayIndex + 1) % textArray.length;
                setTimeout(type, typingSpeed + 500);
            }
        }

        setTimeout(type, newTextDelay);
    }

    const statValues = document.querySelectorAll('.stat-value');
    if (statValues.length > 0) {
        const observerOptions = { threshold: 0.5 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const endVal = parseInt(target.getAttribute('data-target'), 10);
                    let currentVal = 0;
                    const duration = 1500;
                    const increment = endVal / (duration / 16);
                    
                    const counter = setInterval(() => {
                        currentVal += increment;
                        if (currentVal >= endVal) {
                            target.textContent = endVal;
                            clearInterval(counter);
                        } else {
                            target.textContent = Math.floor(currentVal);
                        }
                    }, 16);
                    observer.unobserve(target);
                }
            });
        }, observerOptions);

        statValues.forEach(val => observer.observe(val));
    }

    const bars = document.querySelectorAll('.progress-bar-fill');
    if (bars.length > 0) {
        setTimeout(() => {
            bars.forEach(bar => {
                const targetWidth = bar.getAttribute('data-width');
                bar.style.width = targetWidth;
            });
        }, 300);
    }
});