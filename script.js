// Set current year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Dark / Light theme toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", "light");
  if (themeIcon) themeIcon.textContent = "🌙";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "dark");
      if (themeIcon) themeIcon.textContent = "☀️";
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("portfolio-theme", "light");
      if (themeIcon) themeIcon.textContent = "🌙";
    }
  });
}

// Contact form handler via FormSubmit
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const nameInput = document.getElementById("name");
    const senderName = nameInput ? nameInput.value.trim() : "there";

    if (submitBtn) submitBtn.disabled = true;
    formStatus.textContent = "Sending your message...";

    try {
      const response = await fetch("https://formsubmit.co/ajax/francisconguis06@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm),
      });

      if (response.ok) {
        formStatus.textContent = `Thanks, ${senderName}! Your message has been sent.`;
        contactForm.reset();
      } else {
        formStatus.textContent = "Something went wrong. Please try again later.";
      }
    } catch {
      formStatus.textContent = "Network error. Please check your connection and try again.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// Projects horizontal carousel
const projectsTrack = document.getElementById("projectsTrack");
const projectsPrev = document.getElementById("projectsPrev");
const projectsNext = document.getElementById("projectsNext");
const projectsDots = document.getElementById("projectsDots");

if (projectsTrack && projectsPrev && projectsNext && projectsDots) {
  const cards = Array.from(projectsTrack.querySelectorAll(".project-card"));

  const getPerPage = () => (window.innerWidth <= 900 ? 1 : 3);
  const getTotalPages = () => Math.max(1, Math.ceil(cards.length / getPerPage()));

  const getPageOffset = (pageIndex) => {
    const firstCard = cards[pageIndex * getPerPage()];
    return firstCard ? firstCard.offsetLeft : 0;
  };

  const getCurrentPage = () => {
    const total = getTotalPages();
    const scrollLeft = projectsTrack.scrollLeft;
    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < total; i++) {
      const diff = Math.abs(scrollLeft - getPageOffset(i));
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }
    return closest;
  };

  const scrollToPage = (pageIndex) => {
    const clamped = Math.max(0, Math.min(getTotalPages() - 1, pageIndex));
    projectsTrack.scrollTo({
      left: getPageOffset(clamped),
      behavior: "smooth",
    });
  };

  const renderDots = () => {
    const total = getTotalPages();
    projectsDots.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Go to project page ${i + 1}`);
      dot.addEventListener("click", () => scrollToPage(i));
      projectsDots.appendChild(dot);
    }
  };

  const updateControls = () => {
    const page = getCurrentPage();
    const total = getTotalPages();
    projectsPrev.disabled = page <= 0;
    projectsNext.disabled = page >= total - 1;

    projectsDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === page);
    });
  };

  projectsPrev.addEventListener("click", () => scrollToPage(getCurrentPage() - 1));
  projectsNext.addEventListener("click", () => scrollToPage(getCurrentPage() + 1));

  projectsTrack.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", () => {
    renderDots();
    updateControls();
  });

  renderDots();
  updateControls();
}
