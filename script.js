
const main = document.querySelector(".main");


const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");


const dancingVideo = document.getElementById("myVideo1");
const bgVideo = document.getElementById("myVideo");


const mainsSection = document.querySelector(".mains");
const copyrightSection = document.querySelector(".copyright");



if (dancingVideo) {
    dancingVideo.style.display = "none";
    dancingVideo.pause();
}


noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("touchstart", function (e) {
    e.preventDefault();
    moveButton();
}, { passive: false });

function moveButton() {
    const padding = 20;

    const mainRect = main.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxLeft = mainRect.width - btnWidth - padding;
    const maxTop = mainRect.height - btnHeight - padding;

    let newLeft;
    let newTop;
    let tries = 0;

    do {
        newLeft = Math.random() * (maxLeft - padding) + padding;
        newTop = Math.random() * (maxTop - padding) + padding;
        tries++;
    } while (
        newLeft > mainRect.width / 2 - 140 &&
        newLeft < mainRect.width / 2 + 140 &&
        newTop > 40 &&
        newTop < 180 &&
        tries < 100
    );

    noBtn.style.left = `${newLeft}px`;
    noBtn.style.top = `${newTop}px`;
}



function handleYesClick(e) {
    e.preventDefault(); 

    
    if (mainsSection) mainsSection.style.display = "none";
    if (copyrightSection) copyrightSection.style.display = "none";

    if (bgVideo) {
        bgVideo.pause();
        bgVideo.style.display = "none";
    }

    if (dancingVideo) {
      
        dancingVideo.style.position = "fixed";
        dancingVideo.style.top = "0";
        dancingVideo.style.left = "0";
        dancingVideo.style.width = "100vw";
        dancingVideo.style.height = "100vh";
        dancingVideo.style.objectFit = "contain"; 
        
        dancingVideo.style.backgroundColor = "black";
        dancingVideo.style.zIndex = "99999";
        dancingVideo.style.display = "block";

        dancingVideo.muted = false;
        dancingVideo.currentTime = 0;
        
        dancingVideo.play().catch(error => {
            console.log("Audio play blocked, playing muted:", error);
            dancingVideo.muted = true;
            dancingVideo.play();
        });
    }
}


yesBtn.addEventListener("click", handleYesClick);
const yesLink = yesBtn.querySelector("a");
if (yesLink) {
    yesLink.addEventListener("click", handleYesClick);
}