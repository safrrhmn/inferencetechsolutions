/* ==========================================================================
   Inference Tech Solutions — Client-Side Interactivity
   ========================================================================== */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const contactEmail = config.email || "inferencetechsolutionsllc@gmail.com";

  // 1. Apply centralized site configuration
  const emailLink = document.getElementById("contact-email-link");
  const footerEmailLink = document.getElementById("footer-email-link");
  const phoneRow = document.getElementById("contact-phone-row");
  const phoneLink = document.getElementById("contact-phone-link");
  const locationEl = document.getElementById("contact-location");
  const yearEl = document.getElementById("current-year");

  if (emailLink) {
    emailLink.textContent = contactEmail;
    emailLink.href = `mailto:${contactEmail}`;
  }
  if (footerEmailLink) {
    footerEmailLink.textContent = contactEmail;
    footerEmailLink.href = `mailto:${contactEmail}`;
  }
  if (config.phone && phoneRow && phoneLink) {
    phoneLink.textContent = config.phone;
    phoneLink.href = `tel:${config.phone.replace(/[^+\d]/g, "")}`;
    phoneRow.hidden = false;
  }
  if (config.location && locationEl) {
    locationEl.textContent = config.location;
  }
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky header scroll state
  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // 3. Mobile navigation drawer
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  const closeNav = () => {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  // 4. Interactive Architecture Reference Blueprint
  const archLayersData = {
    edge: {
      badge: "Layer 01 • Edge & Security",
      title: "Edge, API Gateway & Zero-Trust Security",
      desc: "Every request enters through hardened traffic controls enforcing rate limiting, token validation, TLS termination, and least-privilege routing before reaching internal services.",
      patterns: [
        "Centralized OAuth2 / OIDC identity federation",
        "WAF threat rules, throttling & DDoS shielding",
        "Mutual TLS (mTLS) for service-to-service trust"
      ],
      deliverables: [
        "Hardened API gateway & OpenAPI contracts",
        "Automated certificate & secrets rotation",
        "Audit-ready access & request logging"
      ],
      focus: "Low-overhead edge latency (< 15ms overhead) & zero-trust posture"
    },
    services: {
      badge: "Layer 02 • Application Services",
      title: "Java & Spring Boot Microservices",
      desc: "Domain-aligned microservices built with modern Java and Spring Boot, eliminating monolithic contention while maintaining strict resilience, observability, and API backward compatibility.",
      patterns: [
        "Circuit breakers, bulkheads & exponential backoff (Resilience4j)",
        "Stateless horizontal scaling & graceful shutdown",
        "Java 21 virtual threads & tuned connection pooling"
      ],
      deliverables: [
        "Modular Spring Boot 3 service templates",
        "Clean REST/gRPC contracts & schema versioning",
        "JVM profiling baselines & heap/GC tuning guides"
      ],
      focus: "High concurrency, predictable tail latency & rapid feature delivery"
    },
    messaging: {
      badge: "Layer 03 • Async & Eventing",
      title: "Messaging Queues & Event Streaming",
      desc: "Asynchronous event backbones absorb traffic bursts and decouple critical workflows so downstream slowdowns never cascade into user-facing outages.",
      patterns: [
        "Transactional Outbox & Saga orchestration patterns",
        "Idempotent consumers with replayable dead-letter queues",
        "Partition scaling & consumer-lag autoscaling (KEDA)"
      ],
      deliverables: [
        "Kafka / RabbitMQ / SQS topology & retention design",
        "Schema Registry governance & compatibility gates",
        "Automated DLQ alerting & reprocessing runbooks"
      ],
      focus: "Guaranteed delivery semantics & burst absorption up to 50K+ TPS"
    },
    cloud: {
      badge: "Layer 04 • Infrastructure",
      title: "AWS Cloud & Kubernetes Orchestration",
      desc: "Repeatable, multi-AZ AWS infrastructure and hardened Kubernetes clusters managed declaratively with Terraform and GitOps for predictable recovery and cost efficiency.",
      patterns: [
        "Multi-account AWS Landing Zone & least-privilege IAM",
        "Amazon EKS with Karpenter, HPA & Pod Disruption Budgets",
        "Automated ArgoCD GitOps & blue/green or canary rollouts"
      ],
      deliverables: [
        "Reusable Terraform modules & policy-as-code checks",
        "Production Helm charts & zero-downtime release pipelines",
        "FinOps rightsizing & multi-AZ failover validation"
      ],
      focus: "Target 99.99% availability with reproducible Infrastructure as Code"
    },
    quality: {
      badge: "Layer 05 • Quality & Reliability",
      title: "QA Automation, Performance & Observability",
      desc: "Quality and performance are verified continuously rather than bolted on before go-live. Automated test suites and distributed tracing catch regressions before production impact.",
      patterns: [
        "Shift-left unit, Testcontainers, contract & Playwright suites",
        "Distributed load, stress, spike & soak tests (JMeter / k6 / Gatling)",
        "Unified OpenTelemetry traces, metrics & SLO burn alerts"
      ],
      deliverables: [
        "CI/CD regression & performance quality gates",
        "Bottleneck remediation & capacity sizing reports",
        "Grafana / Prometheus / Datadog Golden Signals dashboards"
      ],
      focus: "Measurable SLA proof & sub-minute root-cause visibility"
    }
  };

  const layerButtons = document.querySelectorAll(".arch-layer");
  const archBadge = document.getElementById("arch-badge");
  const archHeading = document.getElementById("arch-heading");
  const archDesc = document.getElementById("arch-desc");
  const archPatterns = document.getElementById("arch-patterns");
  const archDeliverables = document.getElementById("arch-deliverables");
  const archFocus = document.getElementById("arch-focus");

  const renderList = (el, items) => {
    if (!el) return;
    el.innerHTML = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      el.appendChild(li);
    });
  };

  layerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-layer");
      const data = archLayersData[key];
      if (!data) return;

      layerButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (archBadge) archBadge.textContent = data.badge;
      if (archHeading) archHeading.textContent = data.title;
      if (archDesc) archDesc.textContent = data.desc;
      if (archFocus) archFocus.textContent = data.focus;
      renderList(archPatterns, data.patterns);
      renderList(archDeliverables, data.deliverables);
    });
  });

  // 5. Filterable Technology Matrix
  const filterPills = document.querySelectorAll(".filter-pill");
  const techCards = document.querySelectorAll(".tech-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.getAttribute("data-filter");

      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-pressed", String(active));
      });

      techCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // 6. Sector Switcher Highlight
  const sectorTabs = document.querySelectorAll(".sector-tab");
  const sectorCards = document.querySelectorAll("[data-sector-card]");

  sectorTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-sector");
      sectorTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      sectorCards.forEach((card) => {
        const type = card.getAttribute("data-sector-card");
        if (target === "all") {
          card.classList.remove("is-dimmed", "is-focused");
        } else {
          const match = type === target;
          card.classList.toggle("is-focused", match);
          card.classList.toggle("is-dimmed", !match);
        }
      });
    });
  });

  // 7. Case Study Detail Modal
  const caseData = {
    benefits: {
      sector: "Government • State Agency",
      sectorClass: "case-sector case-sector-gov",
      title: "Benefits Processing Platform Modernization",
      summary: "Decomposed a tightly coupled legacy Java application into resilient Spring Boot microservices on Amazon EKS backed by asynchronous Kafka event processing.",
      challenge: "Annual open-enrollment spikes repeatedly saturated database connection pools and caused multi-hour outages, delaying critical citizen determinations and creating heavy manual backlog.",
      solution: [
        "Applied strangler-fig decomposition to isolate eligibility, intake, notifications, and document processing into independent Spring Boot 3 services.",
        "Introduced Apache Kafka topics with schema validation and dead-letter queues to absorb traffic spikes asynchronously.",
        "Built GovCloud-ready Terraform modules, Amazon EKS deployment pipelines via ArgoCD, and audit-ready OpenTelemetry logging.",
        "Validated peak enrollment scenarios with distributed JMeter soak and spike suites prior to zero-downtime traffic cutover."
      ],
      stack: "Java 21 • Spring Boot 3 • Amazon EKS • Apache Kafka • Aurora PostgreSQL • Terraform • ArgoCD • JMeter",
      outcomes: [
        "4× peak submission throughput sustained with zero service restarts",
        "Zero-downtime blue/green cutover from legacy platform",
        "Automated CI/CD regression and security gates aligned to audit standards"
      ]
    },
    payments: {
      sector: "Private • Financial Services",
      sectorClass: "case-sector case-sector-private",
      title: "Event-Driven Payment Queue Resilience",
      summary: "Eliminated synchronous settlement bottlenecks and fragile retry loops using hardened RabbitMQ and Kafka messaging topologies with transactional outbox guarantees.",
      challenge: "Cascading timeouts across downstream partner APIs drove p99 processing latency above 820ms and risked duplicate message execution during broker failover events.",
      solution: [
        "Implemented transactional outbox publishing and strictly idempotent consumers across settlement and ledger microservices.",
        "Replaced unbounded retries with exponential backoff, circuit breakers (Resilience4j), and operator-friendly dead-letter replay tooling.",
        "Partitioned high-volume queues with consumer-lag autoscaling and full end-to-end distributed trace correlation.",
        "Executed chaos failover drills and 24-hour soak testing simulating 50,000 TPS sustained burst load."
      ],
      stack: "Java 17 • Spring Boot • RabbitMQ • Apache Kafka • Resilience4j • OpenTelemetry • Grafana • Gatling",
      outcomes: [
        "p99 processing latency reduced from 820ms to 110ms",
        "Zero duplicate settlements verified across broker failover chaos tests",
        "50,000 TPS peak throughput validated with stable memory profile"
      ]
    },
    logistics: {
      sector: "Private • Logistics & Retail",
      sectorClass: "case-sector case-sector-private",
      title: "Peak Load Readiness & EKS Cost Optimization",
      summary: "Combined deep JVM profiling, SQL tuning, Kubernetes autoscaling, and automated k6 performance gates to prepare for peak seasonal traffic while cutting AWS spend.",
      challenge: "Unpredictable tail latency spikes during promotional surges prompted chronic over-provisioning of EC2 nodes and database instances, driving runaway monthly cloud bills.",
      solution: [
        "Profiled hot Java services under synthetic peak traffic to eliminate N+1 ORM queries, lock contention, and excessive GC stop-the-world pauses.",
        "Right-sized Kubernetes resource requests/limits and deployed Karpenter + HPA policies tailored to real latency and queue-depth metrics.",
        "Embedded lightweight Grafana k6 performance smoke tests directly into pull-request CI workflows to prevent future regressions."
      ],
      stack: "AWS EKS • Karpenter • Java / Spring Boot • PostgreSQL • Grafana k6 • JMeter • Prometheus • Datadog",
      outcomes: [
        "38% reduction in monthly EKS compute expenditure",
        "Consistent sub-200ms p95 API latency during simulated 3× peak traffic",
        "Automated performance regression checks on every release candidate"
      ]
    }
  };

  const modal = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const modalSector = document.getElementById("modal-sector");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalChallenge = document.getElementById("modal-challenge");
  const modalSolution = document.getElementById("modal-solution");
  const modalStack = document.getElementById("modal-stack");
  const modalOutcomes = document.getElementById("modal-outcomes");
  const modalCta = document.getElementById("modal-cta");
  let lastFocusedEl = null;

  const openModal = (id) => {
    const item = caseData[id];
    if (!item || !modal) return;
    lastFocusedEl = document.activeElement;

    modalSector.textContent = item.sector;
    modalSector.className = item.sectorClass;
    modalTitle.textContent = item.title;
    modalSummary.textContent = item.summary;
    modalChallenge.textContent = item.challenge;
    modalStack.textContent = item.stack;
    renderList(modalSolution, item.solution);
    renderList(modalOutcomes, item.outcomes);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll(".case-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-case")));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalCta) modalCta.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // 8. Copy email helper
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(contactEmail);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyBtn.textContent = "Select email";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      }
    });
  }

  // 9. Contact form validation & submission
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  const showStatus = (type, html) => {
    if (!statusEl) return;
    statusEl.className = `form-status is-${type}`;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
  };

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const fullName = form.fullName.value.trim();
      const workEmail = form.workEmail.value.trim();
      const organization = form.organization.value.trim();
      const sector = form.sector.value.trim();
      const message = form.message.value.trim();
      const focuses = Array.from(form.querySelectorAll('input[name="focus"]:checked')).map((el) => el.value);

      if (!fullName || !workEmail || !sector || !message) {
        showStatus("error", "Please complete all required fields marked with <strong>*</strong>.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(workEmail)) {
        showStatus("error", "Please enter a valid work email address.");
        return;
      }

      const payload = { fullName, workEmail, organization, sector, focuses, message };

      if (config.formEndpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        try {
          const response = await fetch(config.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
          if (!response.ok) throw new Error("Request failed");
          showStatus(
            "success",
            "Thank you — your consultation request has been received. Our engineering team will follow up shortly."
          );
          form.reset();
        } catch {
          showStatus(
            "error",
            `We could not send your request automatically. Please email us directly at <a href="mailto:${contactEmail}">${contactEmail}</a>.`
          );
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Inquiry";
        }
        return;
      }

      // Static mode: build pre-filled mailto link and inform user honestly
      const subject = encodeURIComponent(`[Consultation Inquiry] ${sector} — ${organization || fullName}`);
      const bodyLines = [
        `Name: ${fullName}`,
        `Email: ${workEmail}`,
        `Organization: ${organization || "Not specified"}`,
        `Sector: ${sector}`,
        `Focus Areas: ${focuses.length ? focuses.join(", ") : "General Consulting"}`,
        "",
        "Project Overview:",
        message
      ];
      const mailtoHref = `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      showStatus(
        "success",
        `Your inquiry has been validated and prepared. Because this site is currently in static mode (no live form endpoint configured), please click <a href="${mailtoHref}">open pre-filled email draft</a> to send it directly to ${contactEmail}.`
      );
    });
  }

  // 10. Scroll reveal animation
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();
