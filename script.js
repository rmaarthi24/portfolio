// =====================================
// SECTION NAVIGATION
// =====================================

function showSection(id){

    document.querySelectorAll(".section").forEach(section=>{
        section.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    document.querySelector(".main").scrollTo({
        top:0,
        behavior:"smooth"
    });

}

function setActive(element,id){

    document.querySelectorAll(".sidebar nav a").forEach(link=>{
        link.classList.remove("active-link");
    });

    element.classList.add("active-link");

    showSection(id);

}


// =====================================
// PARTICLE BACKGROUND
// =====================================

const canvas=document.getElementById("network");
const ctx=canvas.getContext("2d");

function resizeCanvas(){

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);


// =====================================
// PARTICLE SETTINGS
// =====================================

const particles=[];

const particleCount=150;

for(let i=0;i<particleCount;i++){

    particles.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        vx:(Math.random()-0.5)*0.35,

        vy:(Math.random()-0.5)*0.35,

        radius:Math.random()*2+1

    });

}


// =====================================
// ANIMATION
// =====================================

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Draw Lines

    for(let i=0;i<particles.length;i++){

        for(let j=i+1;j<particles.length;j++){

            const dx=particles[i].x-particles[j].x;
            const dy=particles[i].y-particles[j].y;

            const distance=Math.sqrt(dx*dx+dy*dy);

            if(distance<130){

                ctx.beginPath();

                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                ctx.strokeStyle=
                "rgba(59,130,246,"+(1-distance/130)+")";

                ctx.lineWidth=0.7;

                ctx.stroke();

            }

        }

    }

    // Draw Particles

    particles.forEach(p=>{

        p.x+=p.vx;
        p.y+=p.vy;

        if(p.x<=0||p.x>=canvas.width){

            p.vx*=-1;

        }

        if(p.y<=0||p.y>=canvas.height){

            p.vy*=-1;

        }

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI*2
        );

        ctx.fillStyle="#60A5FA";

        ctx.shadowBlur=10;

        ctx.shadowColor="#3B82F6";

        ctx.fill();

    });

    requestAnimationFrame(animate);

}

animate();


// =====================================
// PARALLAX EFFECT
// =====================================

document.addEventListener("mousemove",(e)=>{

    const profile=document.querySelector(".profile");

    if(profile){

        const x=(window.innerWidth/2-e.clientX)/40;
        const y=(window.innerHeight/2-e.clientY)/40;

        profile.style.transform=
        `translate(${x}px,${y}px)`;

    }

});


// =====================================
// BUTTON HOVER EFFECT
// =====================================

document.querySelectorAll(".btn,.btn-outline").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-4px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0px)";

    });

});


// =====================================
// CARD HOVER EFFECT
// =====================================

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-8px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});


// =====================================
// PROFILE IMAGE GLOW
// =====================================

const profile=document.querySelector(".profile");

if(profile){

setInterval(()=>{

profile.style.boxShadow=
`0 0 ${20+Math.random()*15}px #2563eb`;

},800);

}


// =====================================
// DEFAULT HOME
// =====================================

showSection("home");