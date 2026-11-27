(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
      toggle.textContent = open ? "Close" : "Menu";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        toggle.textContent = "Menu";
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        toggle.textContent = "Menu";
        toggle.focus();
      }
    });
  }

  const filters = document.querySelector(".filters");
  if (filters) {
    const cards = document.querySelectorAll(".plan-card");
    const groups = document.querySelectorAll(".plan-group");
    filters.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      const filter = button.getAttribute("data-filter");
      filters.querySelectorAll("button").forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      cards.forEach(function (card) {
        const show = filter === "all" || card.getAttribute("data-group") === filter;
        card.hidden = !show;
      });
      groups.forEach(function (group) {
        const show = filter === "all" || group.getAttribute("data-group") === filter;
        group.hidden = !show;
      });
    });
  }

  const dialog = document.querySelector("dialog.lightbox");
  if (dialog) {
    const image = dialog.querySelector("img");
    const caption = dialog.querySelector("p");
    document.querySelectorAll("[data-lightbox]").forEach(function (trigger) {
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        const source = trigger.querySelector("img");
        image.src = trigger.getAttribute("href") || (source && (source.currentSrc || source.src)) || "";
        image.alt = source ? source.alt : "";
        caption.textContent = trigger.getAttribute("data-caption") || image.alt;
        if (typeof dialog.showModal === "function") dialog.showModal();
      });
    });
    dialog.querySelector("[data-close]").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      image.removeAttribute("src");
    });
  }

  const form = document.querySelector("#vip-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const error = form.querySelector(".form-error");
      const success = form.querySelector(".form-success");
      error.hidden = true;
      if (form.company && form.company.value) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const agent = String(data.get("agent") || "").trim();
      const message = String(data.get("message") || "").trim();
      const consent = form.querySelector('input[name="consent"]').checked;

      if (!name || !email || !phone || !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.hidden = false;
        error.textContent = "Add your name, a valid email, a phone number, and consent before sending.";
        return;
      }

      const lines = [
        "Arbor Grove VIP enquiry",
        "",
        "Name: " + name,
        "Email: " + email,
        "Phone: " + phone,
        "Real estate agent: " + (agent || "Not specified"),
        message ? "Message: " + message : "",
        "",
        "I agree that RE/MAX Your Community Realty Inc., Brokerage may contact me about Arbor Grove by Royal Pine Homes."
      ].filter(Boolean);

      success.hidden = false;
      success.querySelector("[data-summary]").textContent = lines.join("\n");
      window.location.href =
        "mailto:info@jatingill.com?subject=" +
        encodeURIComponent("Arbor Grove VIP access") +
        "&body=" +
        encodeURIComponent(lines.join("\n"));
    });
  }
})();
