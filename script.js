// ---------- Mobile Menu ----------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active"); // Menu show/hide
  menuToggle.classList.toggle("active"); // Hamburger → Cross
});


document.addEventListener("DOMContentLoaded", () => {

  // ---------- Typed.js ----------
  new Typed(".text",  {
    strings: ["Frontend Developer", "WordPress Designer", "UI/UX Designer"],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true
  });
// heading effect





  // ---------- Linear Progress Animation ----------
  const linearBars = document.querySelectorAll(".progress-bar");

  const animateLinearBars = () => {
    linearBars.forEach(bar => {
      const percent = bar.getAttribute("data-percent");
      bar.style.transition = "width 1.5s ease-in-out";
      bar.style.width = percent + "%";

      let count = 0;
      const interval = setInterval(() => {
        if (count >= percent) {
          clearInterval(interval);
        } else {
          count++;
          bar.textContent = count + "%";
        }
      }, 15);
    });
  };

  // ---------- Radial Progress Animation ----------
  const radialSkills = document.querySelectorAll(".radial-skill");

  const animateRadial = () => {
    radialSkills.forEach(skill => {
      const circle = skill.querySelector(".radial-progress");
      const label = skill.querySelector(".radial-label");
      const percent = skill.getAttribute("data-percent");

      const radius = circle.r.baseVal.value;
      const circumference = 2 * Math.PI * radius;

      circle.style.strokeDasharray = circumference;
      circle.style.transition = "stroke-dashoffset 1.5s ease-in-out";

      const offset = circumference - (percent / 100) * circumference;
      circle.style.strokeDashoffset = offset;
      label.textContent = percent + "%";
    });
  };

  // ---------- Intersection Observer ----------
  const skillSection = document.getElementById("skills");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateLinearBars();
        animateRadial();
        observer.unobserve(skillSection); // একবার fill হলে আর animate হবে না
      }
    });
  }, { threshold: 0.5 });

  observer.observe(skillSection);

  // ---------- AOS ----------
  if (AOS) {
    AOS.init({
      duration: 1000,
      once: true
    });
  }

});

  //  সব screenshot auto scroll করবে
    const boxes = document.querySelectorAll(".screenshot-box");

    boxes.forEach(box => {
      let scrollSpeed = 1;
      let direction = 1;

      setInterval(() => {
        box.scrollTop += scrollSpeed * direction;

        if (box.scrollTop + box.clientHeight >= box.scrollHeight) {
          direction = -1;
        } else if (box.scrollTop <= 0) {
           direction = 1;
        }
      }, 30);
    });

