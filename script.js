(() => {
  const cfg = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const email = cfg.email || "inferencetechsolutionsllc@gmail.com";

  // Contact details from site-config.js
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.textContent = email;
    a.href = `mailto:${email}`;
  });
  if (cfg.phone) {
    $("phone-link").textContent = cfg.phone;
    $("phone-link").href = `tel:${cfg.phone.replace(/[^+\d]/g, "")}`;
    $("phone-row").hidden = false;
  }
  if (cfg.location) $("location").textContent = cfg.location;
  for (const [name, url] of Object.entries({ LinkedIn: cfg.linkedin, GitHub: cfg.github })) {
    if (!url) continue;
    const a = document.createElement("a");
    a.href = url;
    a.textContent = name;
    document.querySelector(".footer-contact").append(a);
  }
  $("year").textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = $("menu-toggle");
  const nav = $("site-nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !nav.classList.contains("is-open")) return;
    setMenu(false);
    toggle.focus();
  });

  // Links to a layer (hero diagram, shared URLs) should open it, not just scroll there
  const openLayer = (hash) => {
    const el = hash.startsWith("#layer-") && $(hash.slice(1));
    if (el) el.open = true;
  };
  document.querySelectorAll('a[href^="#layer-"]').forEach((a) =>
    a.addEventListener("click", () => openLayer(a.getAttribute("href")))
  );
  openLayer(location.hash);

  const copyBtn = $("copy-email");
  if (navigator.clipboard) {
    copyBtn.hidden = false;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied";
      } catch {
        copyBtn.textContent = "Couldn’t copy";
      }
      setTimeout(() => (copyBtn.textContent = "Copy email"), 2000);
    });
  }

  // Contact form
  const form = $("contact-form");
  const status = $("form-status");
  const submit = $("submit-btn");
  const label = cfg.formEndpoint ? "Send request" : "Continue in your email app";
  submit.textContent = label;
  form.noValidate = true;

  const required = {
    fullName: "Enter your name.",
    workEmail: "Enter your email address.",
    sector: "Choose a sector.",
    message: "Tell us a little about your project."
  };

  const check = (name) => {
    const el = form.elements[name];
    let msg = el.value.trim() ? "" : required[name];
    if (!msg && name === "workEmail" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))
      msg = "Enter a full email address, like name@example.com.";
    if (msg) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
    $(`${name}-error`).textContent = msg;
    $(`${name}-error`).hidden = !msg;
    return !msg;
  };

  // Once a field is flagged, clear the error as soon as it's fixed
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid")) check(e.target.name);
  });

  const showStatus = (text, isError = false) => {
    status.textContent = text;
    status.classList.toggle("is-error", isError);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    showStatus("");
    const bad = Object.keys(required).filter((name) => !check(name));
    if (bad.length) return form.elements[bad[0]].focus();

    const fd = new FormData(form);
    const val = (k) => (fd.get(k) || "").trim();
    const data = {
      fullName: val("fullName"),
      workEmail: val("workEmail"),
      organization: val("organization"),
      sector: val("sector"),
      focuses: fd.getAll("focus"),
      message: val("message")
    };

    if (!cfg.formEndpoint) {
      const subject = `Consultation request from ${data.organization || data.fullName}`;
      const body = [
        `Name: ${data.fullName}`,
        `Email: ${data.workEmail}`,
        `Organization: ${data.organization || "Not given"}`,
        `Sector: ${data.sector}`,
        `Needs help with: ${data.focuses.join(", ") || "Not given"}`,
        "",
        data.message
      ].join("\r\n");
      location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showStatus(`Your request isn’t sent yet. Your email app should open with it filled in, ready for you to send. If nothing opens, email us at ${email}.`);
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const res = await fetch(cfg.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      showStatus("Request sent. We’ll reply by email.");
    } catch {
      showStatus(`Your request didn’t go through. Try again, or email us at ${email}.`, true);
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });
})();
