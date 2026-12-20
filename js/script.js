document.documentElement.classList.add("js");

// Scroll reveal
try {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".r").forEach((el, i) => {
    el.style.transitionDelay =
      (el.classList.contains("card") ? (i % 3) * 90 : 0) + "ms";

    io.observe(el);
  });
} catch (error) {
  document.querySelectorAll(".r").forEach((el) => {
    el.classList.add("in");
  });
}

// Hero spotlight
const hero = document.querySelector(".hero");

if (hero) {
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();

    hero.style.setProperty("--mx", e.clientX - rect.left + "px");
    hero.style.setProperty("--my", e.clientY - rect.top + "px");
  });
}

// Scroll progress
const progress = document.getElementById("prog");

function updateProgress() {
  const height = document.documentElement.scrollHeight - window.innerHeight;

  const percent = height > 0 ? (window.scrollY / height) * 100 : 0;

  progress.style.width = percent + "%";
}

window.addEventListener("scroll", updateProgress, {
  passive: true,
});

updateProgress();

// 3D member cards
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    card.style.setProperty("--ry", (x - 0.5) * 10 + "deg");
    card.style.setProperty("--rx", (y - 0.5) * -10 + "deg");
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  });
});
