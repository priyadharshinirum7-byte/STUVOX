// ================= IMPACT COUNTERS =================
function animateCounter(id, target){

    const element = document.getElementById(id);

    if(!element){
        return;
    }

    let count = 0;
    const speed = target / 80;

    const update = () =>{

        count += speed;

        if(count < target){

            element.innerText = Math.floor(count) + "+";

            requestAnimationFrame(update);

        }else{

            element.innerText = target + "+";

        }

    };

    update();

}

animateCounter("response-count",250);
animateCounter("idea-count",50);
animateCounter("issue-count",20);
animateCounter("event-count",15);

// ================= MOBILE MENU =================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}
// ================= BACK TO TOP =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
// ================= SEARCH DEPARTMENT =================

const searchInput = document.getElementById("searchDepartment");

if(searchInput){

    searchInput.addEventListener("input", function(){

        const value = this.value.trim().toLowerCase();

        const cards = document.querySelectorAll(".department-card");

        cards.forEach(card => {

            const text = card.textContent.toLowerCase();

            if(text.includes(value)){

                card.style.display = "flex";

            }else{

                card.style.display = "none";

            }

        });

    });

}

// ================= SCROLL REVEAL =================

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section=>{

        const windowHeight = window.innerHeight;

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < windowHeight - 120){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();
// ================= PAGE LOADER =================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        setTimeout(() => {

            loader.classList.add("loader-hide");

        }, 800);

    }

});