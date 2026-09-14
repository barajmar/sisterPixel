// =========================================
// BACK TO TOP BUTTON
// =========================================

// Get the button:
let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// =========================================
// CONTINUOUS CAROUSEL
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const carousel = document.querySelector(".carousel-container");
    const track = document.querySelector(".carousel-track");
    const firstSet = track?.querySelector(".items");

    if (!carousel || !track || !firstSet) return;

    let position = 0;
    let setWidth = 0;
    let lastTime = performance.now();
    let isPaused = false;

    // Pixels per second
    const speed = 100;


    // -----------------------------------------
    // MEASURE CAROUSEL
    // -----------------------------------------

    function calculateSetWidth() {
        setWidth = firstSet.getBoundingClientRect().width;
    }


    // -----------------------------------------
    // PAUSE ON HOVER
    // -----------------------------------------

    carousel.addEventListener("mouseenter", () => {
        isPaused = true;
    });

    carousel.addEventListener("mouseleave", () => {
        isPaused = false;

        // Reset the timer so the carousel doesn't
        // suddenly jump forward after being paused.
        lastTime = performance.now();
    });


    // -----------------------------------------
    // ANIMATION
    // -----------------------------------------

    function animate(currentTime) {

        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;

        // Don't move while hovering
        if (!isPaused) {

            position -= speed * (deltaTime / 1000);

            // Once one complete set has passed,
            // seamlessly move back by exactly that width.
            if (Math.abs(position) >= setWidth) {
                position += setWidth;
            }

            track.style.transform =
                `translate3d(${position}px, 0, 0)`;
        }

        requestAnimationFrame(animate);
    }


    // -----------------------------------------
    // INITIALIZE
    // -----------------------------------------

    calculateSetWidth();

    window.addEventListener("resize", calculateSetWidth);

    requestAnimationFrame(animate);

});