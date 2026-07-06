// script.js - Interactive Portfolio Functionality

document.addEventListener("DOMContentLoaded", () => {
    // 1. Typing Animation
    const textArray = [
        "Hai...",
        "Saya Aisya Nuril Hanifah",
        "Terimakasih Sudah Singgah",
        "Senang Bertemu Denganmu"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    const typingElement = document.getElementById("typing-text");
    const typingSpeed = 100; // Kecepatan mengetik (ms)
    const erasingSpeed = 50;  // Kecepatan menghapus (ms)
    const newTextDelay = 1500; // Jeda sebelum mulai menghapus (ms)

    function typeEffect() {
        if (!typingElement) return;
        
        const currentText = textArray[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        // Tentukan alur pengetikan
        if (!isDeleting && charIndex === currentText.length) {
            // Selesai mengetik seluruh kalimat, bersiap menghapus
            isDeleting = true;
            setTimeout(typeEffect, newTextDelay);
        } else if (isDeleting && charIndex === 0) {
            // Selesai menghapus, ganti ke teks berikutnya
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            setTimeout(typeEffect, 500);
        } else {
            // Lanjutkan mengetik atau menghapus
            setTimeout(typeEffect, isDeleting ? erasingSpeed : typingSpeed);
        }
    }

    // Jalankan efek mengetik
    if (typingElement) {
        setTimeout(typeEffect, 800);
    }

    // 2. Active Menu highlighting on Scroll (ScrollSpy)
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-menu-link");

    function scrollSpy() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120; // Offset penyesuaian tinggi navbar
            const sectionId = section.getAttribute("id");
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", scrollSpy);
    // Jalankan sekali saat load untuk mensinkronkan menu
    scrollSpy();

    // 3. Scroll Reveal Animations (Simple CSS classes toggle on scroll)
    const revealElements = document.querySelectorAll(".scroll-reveal");

    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add("revealed");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    // Jalankan sekali untuk mendeteksi elemen awal
    revealOnScroll();
});

// 4. Loading Preloader Animation Fade-Out
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        preloader.classList.add("preloader-fade");
        setTimeout(() => {
            preloader.style.display = "none";
        }, 600);
    }
});
