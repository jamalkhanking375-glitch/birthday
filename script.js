// =====================================================
// Premium Birthday Website - script.js (Part 1)
// =====================================================

// ------------------------------
// Loader
// ------------------------------

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if(loader){

        setTimeout(() => {

            loader.classList.add("hide");

        },2000);

    }

});

// ------------------------------
// Moving Stars
// ------------------------------

const stars = document.getElementById("stars");

if(stars){

    for(let i=0;i<250;i++){

        const star=document.createElement("div");

        star.className="star";

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        star.style.opacity=Math.random();

        star.style.animationDuration=
        (5+Math.random()*10)+"s";

        stars.appendChild(star);

    }

}

// ------------------------------
// Show Gallery
// ------------------------------

function showGallery(){

    const gallery=document.getElementById("gallery");

    if(gallery){

        gallery.style.display="block";

        gallery.scrollIntoView({

            behavior:"smooth"

        });

    }

}

// ------------------------------
// Lightbox
// ------------------------------

const galleryImages=document.querySelectorAll(".gallery img");

const lightbox=document.querySelector(".lightbox");

if(lightbox){

    const lightImage=lightbox.querySelector("img");

    galleryImages.forEach(image=>{

        image.addEventListener("click",()=>{

            lightbox.style.display="flex";

            lightImage.src=image.src;

        });

    });

    lightbox.addEventListener("click",()=>{

        lightbox.style.display="none";

    });

}

// ------------------------------
// Music Button
// ------------------------------

const music=document.getElementById("bgMusic");

const musicBtn=document.querySelector(".music-btn");

if(musicBtn && music){

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play();

            musicBtn.innerHTML="⏸️";

        }

        else{

            music.pause();

            musicBtn.innerHTML="🎵";

        }

    });

}

// ------------------------------
// Floating Hearts
// ------------------------------

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=
    (18+Math.random()*20)+"px";

    heart.style.animationDuration=
    (4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

},700);

// ------------------------------
// Scroll Animation
// ------------------------------

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("fade");

        }

    });

});

document.querySelectorAll("section").forEach(sec=>{

    observer.observe(sec);

});
// =====================================================
// Premium Birthday Website - script.js (Part 2)
// =====================================================

// ------------------------------
// Fireworks
// ------------------------------

function createFirework(){

    const firework=document.createElement("div");

    firework.className="firework";

    firework.style.left=Math.random()*100+"vw";

    firework.style.top=(20+Math.random()*50)+"vh";

    firework.style.background=
    ["gold","cyan","red","lime","orange","pink"]
    [Math.floor(Math.random()*6)];

    document.body.appendChild(firework);

    setTimeout(()=>{

        firework.remove();

    },1200);

}

setInterval(createFirework,1800);

// ------------------------------
// Confetti
// ------------------------------

function launchConfetti(){

    for(let i=0;i<120;i++){

        const confetti=document.createElement("div");

        confetti.className="confetti";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.background=
        ["red","blue","gold","lime","pink","cyan","orange"]
        [Math.floor(Math.random()*7)];

        confetti.style.animationDuration=
        (3+Math.random()*3)+"s";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },6000);

    }

}

// ------------------------------
// Gift Box
// ------------------------------

const gift=document.querySelector(".gift-box");

if(gift){

    gift.addEventListener("click",()=>{

        launchConfetti();

        alert("🎁 Happy 1st Birthday Hasnain! 🎂");

    });

}

// ------------------------------
// Mouse Sparkle
// ------------------------------

document.addEventListener("mousemove",(e)=>{

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=e.pageX+"px";

    sparkle.style.top=e.pageY+"px";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },800);

});

// ------------------------------
// Countdown
// ------------------------------

const countdown=document.getElementById("countdown");

if(countdown){

    const birthday=new Date();

    birthday.setDate(birthday.getDate()+1);

    function updateCountdown(){

        const now=new Date();

        const diff=birthday-now;

        if(diff<0){

            countdown.innerHTML="🎉 Happy Birthday!";

            return;

        }

        const d=Math.floor(diff/1000/60/60/24);

        const h=Math.floor(diff/1000/60/60)%24;

        const m=Math.floor(diff/1000/60)%60;

        const s=Math.floor(diff/1000)%60;

        countdown.innerHTML=

        d+"d "

        +h+"h "

        +m+"m "

        +s+"s";

    }

    updateCountdown();

    setInterval(updateCountdown,1000);

}

// ------------------------------
// Auto Gallery Animation
// ------------------------------

const images=document.querySelectorAll(".gallery img");

images.forEach((img,index)=>{

    img.style.animationDelay=(index*0.2)+"s";

    img.classList.add("zoom");

});

// ------------------------------
// Welcome Celebration
// ------------------------------

setTimeout(()=>{

    launchConfetti();

},2500);

// ------------------------------
// Floating Balloons Effect
// ------------------------------

const balloons=document.querySelectorAll(".balloon");

balloons.forEach((balloon,index)=>{

    balloon.style.animationDuration=(8+index*2)+"s";

});

// ------------------------------
// Console Message
// ------------------------------

console.log("🎂 Premium Birthday Website Loaded Successfully!");