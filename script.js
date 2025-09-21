const letters = document.querySelectorAll(".loading-text span");

gsap.to(letters, {
  opacity: 1,
  duration: 1.2,
  stagger: 0.15,
  onComplete: () => {
    gsap.to("#loading", {
      opacity: 0,
      duration: 1,
      delay: 0.5,
      onComplete: () => {
        document.getElementById("loading").style.display = "none";

        // ✨ Animate poster-container in beeld
        gsap.to(".poster-con", {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out"
        });

        gsap.to(".button-con", {
          opacity: 1,
          duration:1,
          y: 0,
          ease: "power3.out",
          onComplete: () => {
            let tl = gsap.timeline({repeat: -1, yoyo: true});

            tl.to('.button-con', {rotation: 10, duration: 1, ease: 'power2.inOut'})
              .to('.button-con', {rotation: -10, duration: 1, ease: 'power2.inOut'})
            
          }
        });

        gsap.to(".duim", {
          opacity: 1,
          duration: 1,
          onComplete: () => {
            let tl = gsap.timeline({repeat: -1, yoyo: true});

            tl.to('.duim', {rotation: 10, duration: 1, ease: 'power2.inOut', transformOrigin: "right bottom"})
              .to('.duim', {rotation: -30, duration: 1, ease: 'power2.inOut', transformOrigin: "right bottom"})
          }
        });

      },
    });
  },
});