// =====================================
// SECTION NAVIGATION
// =====================================

function showSection(id) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });


    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");
    }


    // Reset main content scroll
    const main = document.querySelector(".main");

    if (main) {
        main.scrollTop = 0;
    }
}


function setActive(element, id) {

    // Remove active state from all navigation links
    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.remove("active-link");
    });


    // Add active state
    if (element) {
        element.classList.add("active-link");
    }


    // Show selected section
    showSection(id);
}


// =====================================
// PARTICLE BACKGROUND
// =====================================

const canvas = document.getElementById("network");

let ctx = null;

if (canvas) {
    ctx = canvas.getContext("2d");
}


// =====================================
// PARTICLE SETTINGS
// =====================================

// Reduced from 150 to 80 for better performance
const particleCount = 80;

const connectionDistance = 130;

const particles = [];


// =====================================
// CANVAS SIZE
// =====================================

function resizeCanvas() {

    if (!canvas || !ctx) {
        return;
    }


    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );


    canvas.width =
        window.innerWidth * dpr;

    canvas.height =
        window.innerHeight * dpr;


    canvas.style.width =
        window.innerWidth + "px";

    canvas.style.height =
        window.innerHeight + "px";


    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );
}


resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);


// =====================================
// CREATE PARTICLES
// =====================================

function createParticles() {

    particles.length = 0;


    for (let i = 0; i < particleCount; i++) {

        particles.push({

            x:
                Math.random() *
                window.innerWidth,

            y:
                Math.random() *
                window.innerHeight,

            vx:
                (Math.random() - 0.5) *
                0.3,

            vy:
                (Math.random() - 0.5) *
                0.3,

            radius:
                Math.random() * 1.5 + 0.8
        });
    }
}


if (canvas && ctx) {
    createParticles();
}


// =====================================
// PARTICLE ANIMATION
// =====================================

function animateParticles() {

    if (!canvas || !ctx) {
        return;
    }


    // Clear canvas
    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    // =================================
    // UPDATE PARTICLES
    // =================================

    particles.forEach(particle => {

        particle.x += particle.vx;

        particle.y += particle.vy;


        // Horizontal boundary
        if (
            particle.x <= 0 ||
            particle.x >= window.innerWidth
        ) {

            particle.vx *= -1;
        }


        // Vertical boundary
        if (
            particle.y <= 0 ||
            particle.y >= window.innerHeight
        ) {

            particle.vy *= -1;
        }

    });


    // =================================
    // DRAW CONNECTION LINES
    // =================================

    const maxDistanceSquared =
        connectionDistance *
        connectionDistance;


    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const dx =
                particles[i].x -
                particles[j].x;

            const dy =
                particles[i].y -
                particles[j].y;


            // Avoid sqrt unless necessary
            const distanceSquared =
                dx * dx +
                dy * dy;


            if (
                distanceSquared <
                maxDistanceSquared
            ) {

                const distance =
                    Math.sqrt(distanceSquared);


                const opacity =
                    (1 -
                        distance /
                        connectionDistance) *
                    0.5;


                ctx.beginPath();


                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );


                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );


                ctx.strokeStyle =
                    `rgba(59,130,246,${opacity})`;


                ctx.lineWidth = 0.6;


                ctx.stroke();
            }
        }
    }


    // =================================
    // DRAW PARTICLES
    // =================================

    ctx.fillStyle = "#60A5FA";


    particles.forEach(particle => {

        ctx.beginPath();


        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );


        ctx.fill();
    });


    requestAnimationFrame(
        animateParticles
    );
}


// Start animation
if (canvas && ctx) {
    animateParticles();
}


// =====================================
// BUTTON HOVER EFFECT
// =====================================

document
    .querySelectorAll(".btn, .btn-outline")
    .forEach(button => {

        button.addEventListener(
            "mouseenter",
            () => {

                button.style.transform =
                    "translateY(-4px)";
            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform =
                    "translateY(0)";
            }
        );

    });


// =====================================
// CARD HOVER EFFECT
// =====================================

document
    .querySelectorAll(".card")
    .forEach(card => {

        card.addEventListener(
            "mouseenter",
            () => {

                card.style.transform =
                    "translateY(-8px)";
            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "translateY(0)";
            }
        );

    });


// =====================================
// PROFILE IMAGE GLOW
// =====================================

const profile =
    document.querySelector(".profile");


if (profile) {

    let glow = 20;

    let increasing = true;


    setInterval(() => {

        if (increasing) {

            glow += 1;

        } else {

            glow -= 1;

        }


        if (glow >= 35) {

            increasing = false;
        }


        if (glow <= 20) {

            increasing = true;
        }


        profile.style.boxShadow =
            `0 0 ${glow}px rgba(37,99,235,0.8)`;

    }, 100);

}


// =====================================
// DEFAULT HOME
// =====================================

showSection("home");