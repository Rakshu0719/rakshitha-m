document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Lightweight typing effect; no framework or build step required.
  const typed = document.getElementById("typed-word");
  const phrases = ["reliable systems", "useful APIs", "backend solutions"];
  if (typed && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let phraseIndex = 0, charIndex = phrases[0].length, deleting = true;
    const type = () => {
      const current = phrases[phraseIndex];
      if (deleting) {
        charIndex--;
        typed.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
      } else {
        const next = phrases[phraseIndex];
        charIndex++;
        typed.textContent = next.slice(0, charIndex);
        if (charIndex >= next.length) { deleting = true; setTimeout(type, 1450); return; }
      }
      setTimeout(type, deleting ? 45 : 75);
    };
    setTimeout(type, 1800);
  }

  // Keep the custom project pagination in sync with Bootstrap Carousel.
  const carousel = document.getElementById("projectCarousel");
  const indicators = document.querySelectorAll(".carousel-indicators-custom span");
  if (carousel) {
    carousel.addEventListener("slid.bs.carousel", event => {
      indicators.forEach((item, index) => item.classList.toggle("active", index === event.to));
    });
    indicators.forEach(item => item.addEventListener("click", () => {
      const instance = bootstrap.Carousel.getOrCreateInstance(carousel);
      instance.to(Number(item.dataset.slide));
    }));
  }

  // Close mobile navigation after a selection.
  document.querySelectorAll("#mainNav .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      if (nav && nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
    });
  });
  // Contact form submission

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const recipient = "YOUR_EMAIL@gmail.com";

        const subject = encodeURIComponent(
            "Portfolio enquiry from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

        window.location.href =
            "mailto:" + recipient +
            "?subject=" + subject +
            "&body=" + body;

    });

}

});

  // Interactive technology explorer: selecting a skill updates its explanation.
  const technologyInfo = {
    python: {name:"Python", short:"Py", description:"Python is a high-level, general-purpose programming language known for its readable syntax. It is widely used to build backend services, automate repetitive tasks, process data and create integrations.", uses:"Backend APIs · Automation · Data processing · Scripting"},
    fastapi: {name:"FastAPI", short:"Fa", description:"FastAPI is a modern Python web framework for building APIs. It uses Python type hints, supports automatic API documentation and is designed for high-performance request handling.", uses:"REST APIs · Request validation · API documentation · Async services"},
    aws: {name:"AWS", short:"AWS", description:"Amazon Web Services is a cloud computing platform that provides infrastructure and managed services for running applications, storing data, networking and scaling systems.", uses:"Cloud hosting · Storage · Compute · Deployment"},
    redis: {name:"Redis", short:"Re", description:"Redis is an in-memory data store commonly used as a cache, message broker and fast key-value database. It helps applications retrieve frequently used data with low latency.", uses:"Caching · Sessions · Queues · Fast key-value lookups"},
    mongodb: {name:"MongoDB", short:"Mg", description:"MongoDB is a document-oriented NoSQL database that stores data in flexible, JSON-like documents. It is useful when application data needs an adaptable schema and rich querying.", uses:"Document storage · Aggregations · Application data · Flexible schemas"},
    sql: {name:"SQL", short:"SQL", description:"SQL (Structured Query Language) is used to define, query and manage data in relational databases. It supports filtering, joins, grouping, transactions and structured reporting.", uses:"Relational databases · Joins · Reporting · Data analysis"},
    golang: {name:"Go", short:"Go", description:"Go is a compiled, statically typed programming language designed for simplicity and efficient concurrency. It is often used for backend services, networking tools and cloud-native systems.", uses:"Backend services · Concurrency · Networking · Cloud tools"},
    javascript: {name:"JavaScript", short:"JS", description:"JavaScript is a programming language used to add behaviour and interactivity to websites. In the browser it can respond to user actions, update page content and communicate with APIs.", uses:"Interactive UI · DOM updates · Browser events · API requests"},
    bootstrap: {name:"Bootstrap", short:"Bs", description:"Bootstrap is a frontend toolkit with a responsive grid system and reusable UI components. It helps build consistent layouts that adapt to desktop, tablet and mobile screens.", uses:"Responsive layouts · Navigation · Carousels · UI components"},
    solr: {name:"Apache Solr", short:"So", description:"Apache Solr is an open-source search platform built on Apache Lucene. It provides full-text search, indexing, filtering and faceted search capabilities for application data.", uses:"Full-text search · Indexing · Filtering · Faceted search"}
  };
  const technologyButtons = document.getElementById("technologyButtons");
  const detailTitle = document.getElementById("techDetailTitle");
  const detailDescription = document.getElementById("techDetailDescription");
  const detailUses = document.getElementById("techDetailUses");
  const detailIcon = document.getElementById("techDetailIcon");
  function showTechnology(key) {
    const info = technologyInfo[key];
    if (!info) return;
    if (detailTitle) detailTitle.textContent = info.name;
    if (detailDescription) detailDescription.textContent = info.description;
    if (detailUses) detailUses.textContent = info.uses;
    if (detailIcon) detailIcon.textContent = info.short;
    document.querySelectorAll("[data-tech]").forEach(button => {
      button.classList.toggle("active", button.dataset.tech === key);
      button.setAttribute("aria-pressed", button.dataset.tech === key ? "true" : "false");
    });
  }
  document.querySelectorAll("[data-tech]").forEach(button => {
    button.addEventListener("click", () => showTechnology(button.dataset.tech));
  });
  showTechnology("python");

