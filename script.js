

    // Animate the image left and right inside the border
gsap.to(".moving-pic", {
  x: "300%",     // Move full width to the right
  duration: 2,
  ease: "power1.inOut",
  repeat: -1,     // Repeat forever
  yoyo: true      // Go back and forth
});

if (overlay) {
    gsap.to(overlay, {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            overlay.remove();
            console.log("Overlay faded out and removed.");
        }
    });
}
document.addEventListener("DOMContentLoaded", function () {
    // Fade out the bar after a delay
    setTimeout(function () {
        const bars = document.querySelectorAll(".bar");
        bars.forEach(bar => {
            bar.classList.add("fade-out");
        });
    }, 3500); // Adjust the timing as needed

    // Slide the text to the left after the bar fades out
    setTimeout(function () {
        const textElements = document.querySelectorAll(".h1");
        textElements.forEach(text => {
            text.classList.add("slide-left");
        });
    }, 4000); // Adjust the timing as needed
});
