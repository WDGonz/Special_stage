document.addEventListener("DOMContentLoaded", function () {
  const vehicleDetails = {
    "supra-mk4": { title: "Toyota Supra", year: "1993–2002", engine: "3.0L 2JZ-GTE turbo", power: "280–330 CV", torque: "451 N·m", transmission: "Manual 6 vel. / Automática", drivetrain: "Tracción trasera", weight: "1.510–1.595 kg", acceleration: "Aprox. 5,0 s", description: "Gran turismo japonesa con chasis rígido y un legendario motor de seis cilindros en línea." },
    "evo-v": { title: "Lancer Evolution V", year: "1998–1999", engine: "2.0L 4G63 turbo", power: "280 CV", torque: "373 N·m", transmission: "Manual 5 vel.", drivetrain: "AWD", weight: "Aprox. 1.360 kg", acceleration: "Aprox. 4,9 s", description: "Evolución de competición con tracción integral activa y aerodinámica derivada del rally." },
    "gto": { title: "Mitsubishi GTO", year: "1990–1999", engine: "3.0L V6 6G72 twin turbo", power: "280 CV", torque: "407 N·m", transmission: "Manual 6 vel. / Automática", drivetrain: "AWD", weight: "Aprox. 1.710 kg", acceleration: "Aprox. 5,3 s", description: "Coupé gran turismo con doble turbo, tracción integral y tecnología avanzada para los años noventa." },
    "gtr-r32": { title: "Nissan GT-R", year: "1989–1994 (R32)", engine: "2.6L RB26DETT", power: "280 CV", torque: "353 N·m", transmission: "Manual 5 vel.", drivetrain: "ATTESA AWD", weight: "Aprox. 1.430 kg", acceleration: "Aprox. 5,0 s", description: "El legendario Skyline GT-R R32 combinó tracción integral, dirección al eje trasero y gran capacidad de preparación." },
    "nsx": { title: "Honda NSX", year: "1990–2005", engine: "3.0L V6 C30A", power: "270–280 CV", torque: "270–284 N·m", transmission: "Manual 5 vel. / Automática", drivetrain: "Tracción trasera", weight: "Aprox. 1.370 kg", acceleration: "Aprox. 5,7 s", description: "Superdeportivo de motor central desarrollado con aerodinámica precisa y construcción ligera." },
    "supra-2jz": { title: "Supra 2JZ", year: "1993–2002", engine: "3.0L 2JZ-GTE twin turbo", power: "280–330 CV", torque: "451 N·m", transmission: "Manual 6 vel.", drivetrain: "Tracción trasera", weight: "Aprox. 1.510 kg", acceleration: "Aprox. 5,0 s", description: "La variante turbo del Supra MK4 alcanzó fama mundial por su potencia, robustez y facilidad de preparación." },
    "sti": { title: "Impreza WRX STI", year: "2008–2014 (GR)", engine: "2.5L EJ255/EJ257 boxer turbo", power: "300 CV", torque: "407 N·m", transmission: "Manual 6 vel.", drivetrain: "AWD simétrica", weight: "Aprox. 1.530 kg", acceleration: "Aprox. 4,9 s", description: "Sedán de rally con motor bóxer, tracción integral simétrica y diferencial central activo." },
    "s2000": { title: "Honda S2000", year: "1999–2009", engine: "2.0L F20C / 2.2L F22C", power: "240 CV", torque: "220 N·m", transmission: "Manual 6 vel.", drivetrain: "Tracción trasera", weight: "Aprox. 1.250 kg", acceleration: "Aprox. 6,1 s", description: "Roadster de altas revoluciones con distribución 50:50 y una caja manual diseñada para precisión." },
    "rx7-fd": { title: "Mazda RX-7", year: "1992–2002 (FD)", engine: "1.3L 13B-REW biturbo rotativo", power: "255–280 CV", torque: "294–314 N·m", transmission: "Manual 5/6 vel. / Automática", drivetrain: "Tracción trasera", weight: "Aprox. 1.320 kg", acceleration: "Aprox. 5,3 s", description: "Deportivo ligero impulsado por el motor rotativo 13B y equipado con doble secuencia de turbos." },
    "silvia-s15": { title: "Nissan Silvia S15", year: "1999–2002", engine: "2.0L SR20DET turbo", power: "250 CV", torque: "275 N·m", transmission: "Manual 6 vel.", drivetrain: "Tracción trasera", weight: "Aprox. 1.210 kg", acceleration: "Aprox. 5,6 s", description: "Coupé liviano y equilibrado que se convirtió en una referencia mundial del drift y las preparaciones." },
    "ae86-trueno": { title: "Sprinter Trueno AE86", year: "1983–1987", engine: "1.6L 4A-GE atmosférico", power: "130 CV", torque: "150 N·m", transmission: "Manual 5 vel.", drivetrain: "Tracción trasera", weight: "Aprox. 940 kg", acceleration: "Aprox. 8,5 s", description: "Compacto liviano con faros retráctiles, chasis ágil y una gran reputación en las curvas de montaña." },
    "ae86-levin": { title: "Corolla Levin AE86", year: "1983–1987", engine: "1.6L 4A-GE atmosférico", power: "130 CV", torque: "150 N·m", transmission: "Manual 5 vel.", drivetrain: "Tracción trasera", weight: "Aprox. 940 kg", acceleration: "Aprox. 8,5 s", description: "La variante de faros fijos del AE86 comparte el mismo motor, tracción trasera y esencia deportiva." },
    "civic-ek9": { title: "Civic Type R", year: "1997–2000 (EK9)", engine: "1.6L B16B VTEC", power: "185 CV", torque: "161 N·m", transmission: "Manual 5 vel.", drivetrain: "Tracción delantera", weight: "Aprox. 1.090 kg", acceleration: "Aprox. 6,7 s", description: "Primera generación Civic Type R, creada con mayor rigidez, menos peso y un motor VTEC de altas revoluciones." },
    "integra-dc2": { title: "Integra Type R", year: "1995–2001 (DC2)", engine: "1.8L B18C5 VTEC", power: "190 CV", torque: "186 N·m", transmission: "Manual 5 vel.", drivetrain: "Tracción delantera", weight: "Aprox. 1.100 kg", acceleration: "Aprox. 6,7 s", description: "Compacto deportivo conocido por su ligereza, precisión de dirección y respuesta del motor a altas vueltas." }
  };

  const vehicleModalElement = document.getElementById("vehicleModal");
  const vehicleModal = vehicleModalElement && window.bootstrap && window.bootstrap.Modal
    ? window.bootstrap.Modal.getOrCreateInstance(vehicleModalElement)
    : null;

  function openVehicleModal(card) {
    const details = vehicleDetails[card.dataset.car];
    if (!details) return;

    const image = card.querySelector(".card-image img");
    const kicker = card.querySelector(".card-kicker");
    const number = card.querySelector(".card-number");

    document.getElementById("vehicleModalTitle").textContent = details.title;
    document.getElementById("vehicleModalKicker").textContent = kicker ? kicker.textContent : "";
    document.getElementById("vehicleModalDescription").textContent = details.description;
    document.getElementById("vehicleModalImage").src = image.src;
    document.getElementById("vehicleModalImage").alt = image.alt;
    document.getElementById("vehicleModalNumber").textContent = number ? number.textContent : "";
    document.getElementById("specYear").textContent = details.year;
    document.getElementById("specEngine").textContent = details.engine;
    document.getElementById("specPower").textContent = details.power;
    document.getElementById("specTorque").textContent = details.torque;
    document.getElementById("specTransmission").textContent = details.transmission;
    document.getElementById("specDrivetrain").textContent = details.drivetrain;
    document.getElementById("specWeight").textContent = details.weight;
    document.getElementById("specAcceleration").textContent = details.acceleration;

    if (vehicleModal) {
      vehicleModal.show();
    } else {
      vehicleModalElement.classList.add("show");
      vehicleModalElement.style.display = "block";
      vehicleModalElement.setAttribute("aria-hidden", "false");
    }
  }

  document.querySelectorAll(".car-card").forEach(function (card) {
    const imageButton = card.querySelector(".card-image");
    if (!imageButton) return;

    imageButton.addEventListener("click", function () {
      openVehicleModal(card);
    });
    imageButton.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openVehicleModal(card);
      }
    });
  });

  /* ==========================================================
     Experiencia visual: utilidades
     ========================================================== */
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  const lerp = function (a, b, t) { return a + (b - a) * t; };
  const animate = !reduceMotion.matches;

  document.querySelectorAll(".classic-vehicle-card").forEach(function (card, i) {
    card.style.setProperty("--i", i);
  });
  document.querySelectorAll(".vehicle-specs > div").forEach(function (row, i) {
    row.style.setProperty("--i", i);
  });

  /* ==========================================================
     Hero: carrusel + videos
     ========================================================== */
  let startHero = function () {};

  function initHero(carouselElement) {
    const hero = carouselElement.closest(".hero");
    const items = Array.from(carouselElement.querySelectorAll(".carousel-item"));
    const indicators = Array.from(carouselElement.querySelectorAll(".carousel-indicators [data-bs-slide-to]"));
    const previousButton = carouselElement.querySelector(".carousel-control-prev");
    const nextButton = carouselElement.querySelector(".carousel-control-next");
    const autoplayToggle = carouselElement.querySelector(".carousel-autoplay-toggle");
    const inner = carouselElement.querySelector(".carousel-inner");
    const counterCurrent = carouselElement.querySelector(".hero-counter .current");
    const INTERVAL = 5000;
    const scriptElement = document.querySelector('script[src^="script.js"], script[src*="/script.js"]');
    const videoBaseUrl = scriptElement ? scriptElement.src : document.baseURI;
    const videos = new Map();
    const hasAutoplayToggle = Boolean(autoplayToggle);
    const carousel = window.bootstrap && window.bootstrap.Carousel
      ? window.bootstrap.Carousel.getOrCreateInstance(carouselElement, {
          interval: INTERVAL,
          ride: hasAutoplayToggle ? false : "carousel",
          pause: false,
          wrap: true,
          touch: true
        })
      : null;

    let currentIndex = Math.max(0, items.findIndex(function (item) {
      return item.classList.contains("active");
    }));
    let targetIndex = currentIndex;
    let leavingIndex = -1;
    let autoplayEnabled = hasAutoplayToggle ? animate : true;
    let heroVisible = true;
    let pageVisible = !document.hidden;
    let fallbackTimer = null;
    let fallbackHoverPaused = false;

    carouselElement.style.setProperty("--interval", INTERVAL + "ms");

    /* Titulares en líneas enmascaradas para la animación de entrada */
    items.forEach(function (item) {
      const heading = item.querySelector(".hero-copy h1, .hero-copy h2");
      if (!heading || heading.querySelector(".line")) return;
      const parts = heading.innerHTML.split(/<br\s*\/?>/i);
      heading.innerHTML = parts.map(function (part, i) {
        return '<span class="line"><span class="line-inner" style="--l:' + i + '">' + part.trim() + "</span></span>";
      }).join("");
    });

    /* Un <video> por slide, solo se carga el activo */
    items.forEach(function (item) {
      const source = item.dataset.video;
      if (!source) return;
      const image = item.querySelector(".hero-image");
      const video = item.querySelector(".hero-video") || document.createElement("video");
      const videoOnly = !image;

      video.className = "hero-video";
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("aria-hidden", "true");
      video.tabIndex = -1;
      if (image && !video.getAttribute("poster")) {
        video.poster = image.currentSrc || image.src;
      }
      item.classList.toggle("is-video-only", videoOnly);

      const entry = {
        video: video,
        source: new URL(source, videoBaseUrl).href,
        videoOnly: videoOnly,
        failed: false
      };
      video.addEventListener("playing", function () {
        item.classList.add("hero-video-playing");
      });
      video.addEventListener("error", function () {
        if (!video.hasAttribute("src")) return;
        entry.failed = true;
        item.classList.remove("hero-video-playing");
        video.pause();
        video.removeAttribute("src");
        video.load();
      });

      if (!video.isConnected) {
        image.before(video);
      }
      videos.set(item, entry);
    });

    function releaseVideo(entry, item) {
      entry.video.pause();
      if (entry.video.hasAttribute("src")) {
        entry.video.removeAttribute("src");
        entry.video.load();
      }
      item.classList.remove("hero-video-playing");
    }

    function syncHeroVideos() {
      items.forEach(function (item, index) {
        const entry = videos.get(item);
        if (!entry) return;
        const isRelevant = index === targetIndex || index === leavingIndex;
        const wantsVideo = autoplayEnabled && animate;
        const canPlay = autoplayEnabled && heroVisible && pageVisible && !reduceMotion.matches;

        if (!isRelevant || entry.failed || !wantsVideo) {
          releaseVideo(entry, item);
          return;
        }
        if (!entry.video.hasAttribute("src")) {
          entry.video.src = entry.source;
          entry.video.load();
        }
        if (!canPlay) {
          entry.video.pause();
          item.classList.remove("hero-video-playing");
          return;
        }
        const promise = entry.video.play();
        if (promise && promise.catch) {
          promise.catch(function (error) {
            if (error.name === "AbortError") return;
            entry.failed = true;
            releaseVideo(entry, item);
          });
        }
      });
    }

    function markCurrent(index) {
      items.forEach(function (item, i) {
        item.classList.toggle("is-current", i === index);
      });
      if (counterCurrent) {
        counterCurrent.textContent = String(index + 1).padStart(2, "0");
        counterCurrent.classList.remove("tick");
        void counterCurrent.offsetWidth;
        counterCurrent.classList.add("tick");
      }
    }

    function showSlide(index) {
      currentIndex = (index + items.length) % items.length;
      targetIndex = currentIndex;
      leavingIndex = -1;
      items.forEach(function (item, i) {
        item.classList.toggle("active", i === currentIndex);
      });
      indicators.forEach(function (indicator, i) {
        indicator.classList.toggle("active", i === currentIndex);
        indicator.setAttribute("aria-current", i === currentIndex ? "true" : "false");
      });
      markCurrent(currentIndex);
      syncHeroVideos();
    }

    function updateAutoplay() {
      if (autoplayToggle) {
        autoplayToggle.hidden = false;
        autoplayToggle.textContent = autoplayEnabled ? "Pausar" : "Reanudar";
        autoplayToggle.setAttribute(
          "aria-label",
          autoplayEnabled ? "Pausar reproducción automática" : "Reanudar reproducción automática"
        );
      }
      carouselElement.classList.toggle("is-paused", !autoplayEnabled);
      if (inner) inner.setAttribute("aria-live", autoplayEnabled ? "off" : "polite");

      syncHeroVideos();

      if (carousel) {
        if (autoplayEnabled) {
          carousel.cycle();
        } else {
          carousel.pause();
        }
        return;
      }
      if (fallbackTimer !== null) {
        window.clearInterval(fallbackTimer);
        fallbackTimer = null;
      }
      if (autoplayEnabled && !fallbackHoverPaused) {
        fallbackTimer = window.setInterval(function () {
          showSlide(currentIndex + 1);
        }, INTERVAL);
      }
    }

    if (autoplayToggle) {
      autoplayToggle.addEventListener("click", function () {
        autoplayEnabled = !autoplayEnabled;
        updateAutoplay();
      });
      carouselElement.addEventListener("focusin", function (event) {
        if (
          autoplayEnabled &&
          !autoplayToggle.contains(event.target) &&
          event.target.matches(":focus-visible")
        ) {
          autoplayEnabled = false;
          updateAutoplay();
        }
      });
    }

    /* El video entrante arranca durante el fundido; el saliente sigue hasta el final */
    carouselElement.addEventListener("slide.bs.carousel", function (event) {
      leavingIndex = event.from;
      targetIndex = event.to;
      markCurrent(event.to);
      syncHeroVideos();
    });
    carouselElement.addEventListener("slid.bs.carousel", function (event) {
      currentIndex = event.to;
      leavingIndex = -1;
      syncHeroVideos();
    });

    if (!carousel) {
      carouselElement.addEventListener("mouseenter", function () {
        fallbackHoverPaused = true;
        updateAutoplay();
      });
      carouselElement.addEventListener("mouseleave", function () {
        fallbackHoverPaused = false;
        updateAutoplay();
      });
      indicators.forEach(function (indicator) {
        indicator.addEventListener("click", function () {
          showSlide(Number(indicator.dataset.bsSlideTo));
        });
      });
      previousButton.addEventListener("click", function () { showSlide(currentIndex - 1); });
      nextButton.addEventListener("click", function () { showSlide(currentIndex + 1); });
    }

    reduceMotion.addEventListener("change", function (event) {
      if (autoplayToggle && event.matches && autoplayEnabled) {
        autoplayEnabled = false;
        updateAutoplay();
      } else {
        syncHeroVideos();
      }
    });

    /* Pausa videos fuera de pantalla o con la pestaña oculta */
    if ("IntersectionObserver" in window && hero) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        syncHeroVideos();
      }, { threshold: 0.1 }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      pageVisible = !document.hidden;
      syncHeroVideos();
    });

    /* Paralaje suave con el puntero */
    if (hero && finePointer.matches && animate) {
      let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      const step = function () {
        raf = 0;
        cx = lerp(cx, tx, 0.08);
        cy = lerp(cy, ty, 0.08);
        hero.style.setProperty("--mx", cx.toFixed(3));
        hero.style.setProperty("--my", cy.toFixed(3));
        if (Math.abs(cx - tx) > 0.002 || Math.abs(cy - ty) > 0.002) {
          raf = requestAnimationFrame(step);
        }
      };
      const kick = function () { if (!raf) raf = requestAnimationFrame(step); };
      hero.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        const rect = hero.getBoundingClientRect();
        tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        kick();
      });
      hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
    }

    /* Las imágenes de reserva se precargan sin esperar al scroll */
    window.addEventListener("load", function () {
      window.setTimeout(function () {
        carouselElement.querySelectorAll(".hero-image").forEach(function (img) {
          img.loading = "eager";
        });
      }, 800);
    });

    updateAutoplay();
    startHero = function () { markCurrent(currentIndex); };
  }

  const carouselElement = document.getElementById("jdmCarousel");
  if (carouselElement) initHero(carouselElement);

  /* ==========================================================
     Preloader
     ========================================================== */
  const preloader = document.querySelector(".preloader");
  let started = false;
  function startExperience() {
    if (started) return;
    started = true;
    body.classList.add("is-loaded");
    if (preloader) {
      preloader.classList.add("is-done");
      window.setTimeout(function () { preloader.remove(); }, 1100);
    }
    startHero();
  }
  if (!preloader || !animate) {
    startExperience();
  } else {
    const minDelay = new Promise(function (resolve) { window.setTimeout(resolve, 1150); });
    const pageLoaded = new Promise(function (resolve) {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });
    Promise.all([minDelay, pageLoaded]).then(startExperience);
    window.setTimeout(startExperience, 4000);
  }

  /* ==========================================================
     Cabecera: scroll, menú móvil y sección activa
     ========================================================== */
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("siteNav");
  const navToggle = document.querySelector(".nav-toggle");
  const progressBar = document.querySelector(".scroll-progress");
  const toTop = document.querySelector(".to-top");
  const parallaxEls = Array.from(document.querySelectorAll(".manifesto-image"));
  let lastY = window.scrollY;
  let ticking = false;

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open && header) header.classList.remove("is-hidden");
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) setNav(false);
    });
    window.matchMedia("(min-width: 701px)").addEventListener("change", function () { setNav(false); });
  }
  if (header) {
    header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
  }

  function onScrollFrame() {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : "0");
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
      const navOpen = nav && nav.classList.contains("is-open");
      if (Math.abs(y - lastY) > 6) {
        if (!navOpen && y > lastY && y > 320) header.classList.add("is-hidden");
        else if (y < lastY) header.classList.remove("is-hidden");
        lastY = y;
      }
      if (y <= 320) header.classList.remove("is-hidden");
    }
    if (toTop) toTop.classList.toggle("is-visible", y > 900);
    if (animate) {
      parallaxEls.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const p = clamp(((rect.top + rect.height / 2) - window.innerHeight / 2) / (window.innerHeight / 2 + rect.height / 2), -1, 1);
        el.style.setProperty("--p", p.toFixed(3));
      });
    }
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  window.addEventListener("resize", onScrollFrame);
  onScrollFrame();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: animate ? "smooth" : "auto" });
    });
  }

  /* Sección activa en la navegación */
  if ("IntersectionObserver" in window && nav) {
    const links = Array.from(nav.querySelectorAll('a[href^="#"]:not(.nav-cta)'));
    const byId = new Map(links.map(function (link) { return [link.getAttribute("href").slice(1), link]; }));
    const setActive = function (id) {
      links.forEach(function (link) {
        const on = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", on);
        if (on) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
      });
    };
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["garage", "filosofia"].forEach(function (id) {
      const section = document.getElementById(id);
      if (section && byId.has(id)) spy.observe(section);
    });
    const heroSection = document.querySelector(".hero");
    if (heroSection) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) setActive("inicio");
      }, { rootMargin: "-45% 0px -50% 0px" }).observe(heroSection);
    }
    setActive("inicio");
  }

  /* ==========================================================
     Marquesina
     ========================================================== */
  const marqueeTrack = document.querySelector(".marquee-track");
  if (marqueeTrack && marqueeTrack.firstElementChild) {
    const clone = marqueeTrack.firstElementChild.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    marqueeTrack.appendChild(clone);
  }

  /* ==========================================================
     Filtros del garage
     ========================================================== */
  const grid = document.querySelector(".car-grid");
  const filtersElement = document.querySelector(".garage-filters");
  if (grid && filtersElement) {
    const cards = Array.from(grid.querySelectorAll(".car-card"));
    const teaser = grid.querySelector(".classic-garage-card");
    const status = document.getElementById("garageStatus");
    cards.forEach(function (card) {
      const kicker = card.querySelector(".card-kicker");
      card.dataset.brand = kicker ? kicker.textContent.split("·")[0].trim() : "";
    });
    const brands = Array.from(new Set(cards.map(function (c) { return c.dataset.brand; }))).filter(Boolean);

    const makeChip = function (label, value, count) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "filter-chip";
      chip.dataset.filter = value;
      chip.setAttribute("aria-pressed", value === "all" ? "true" : "false");
      chip.innerHTML = label + '<b class="chip-count">' + count + "</b>";
      return chip;
    };
    filtersElement.appendChild(makeChip("TODOS", "all", cards.length));
    brands.forEach(function (brand) {
      const count = cards.filter(function (c) { return c.dataset.brand === brand; }).length;
      filtersElement.appendChild(makeChip(brand, brand, count));
    });

    const applyFilter = function (value) {
      let shown = 0;
      cards.forEach(function (card) {
        const match = value === "all" || card.dataset.brand === value;
        card.hidden = !match;
        card.classList.remove("is-filter-in");
        if (!match) return;
        if (animate) {
          void card.offsetWidth;
          card.style.setProperty("--fd", (shown * 45) + "ms");
          card.classList.add("is-filter-in");
        }
        card.classList.add("is-in");
        shown += 1;
      });
      if (teaser) teaser.hidden = value !== "all";
      if (status) {
        status.textContent = value === "all"
          ? "Mostrando los " + cards.length + " autos"
          : "Mostrando " + shown + (shown === 1 ? " auto" : " autos") + " de " + value;
      }
    };
    cards.forEach(function (card) {
      card.addEventListener("animationend", function () { card.classList.remove("is-filter-in"); });
    });
    filtersElement.addEventListener("click", function (event) {
      const chip = event.target.closest(".filter-chip");
      if (!chip) return;
      filtersElement.querySelectorAll(".filter-chip").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === chip));
      });
      applyFilter(chip.dataset.filter);
    });
  }

  /* ==========================================================
     Revelado al hacer scroll
     ========================================================== */
  const revealGroups = [
    { selector: ".section-heading .eyebrow, .section-heading h2, .section-intro", stagger: 110 },
    { selector: ".garage-filters", stagger: 0 },
    { selector: ".car-card, .classic-garage-card", columns: 3, stagger: 90 },
    { selector: ".manifesto-copy > *", stagger: 100 },
    { selector: ".closing-banner > *", stagger: 130 },
    { selector: ".site-footer > *", stagger: 80 }
  ];
  revealGroups.forEach(function (group) {
    document.querySelectorAll(group.selector).forEach(function (el, i) {
      el.setAttribute("data-reveal", "");
      const slot = group.columns ? i % group.columns : i;
      el.style.setProperty("--d", (slot * group.stagger) + "ms");
    });
  });
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && animate) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Contadores */
  const counters = Array.from(document.querySelectorAll("[data-count]"));
  if (counters.length && "IntersectionObserver" in window && animate) {
    counters.forEach(function (el) { el.textContent = "0"; });
    const countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const start = performance.now();
        const duration = 1500;
        const tick = function (now) {
          const t = clamp((now - start) / duration, 0, 1);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ==========================================================
     Interacción con puntero fino: tilt, imanes y cursor
     ========================================================== */
  if (finePointer.matches && animate) {
    document.querySelectorAll(".car-card").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--ry", ((px - 0.5) * 9).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - py) * 7).toFixed(2) + "deg");
        card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });

    document.querySelectorAll(".button, .nav-cta").forEach(function (button) {
      button.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        const rect = button.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
        button.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px";
      });
      button.addEventListener("pointerleave", function () { button.style.translate = ""; });
    });

    const ring = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor-dot");
    if (ring && dot) {
      const label = ring.querySelector("span");
      let x = -100, y = -100, rx = -100, ry = -100, running = false;
      const loop = function () {
        rx = lerp(rx, x, 0.2);
        ry = lerp(ry, y, 0.2);
        ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
        if (Math.abs(rx - x) > 0.3 || Math.abs(ry - y) > 0.3) {
          requestAnimationFrame(loop);
        } else {
          running = false;
        }
      };
      window.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        x = event.clientX;
        y = event.clientY;
        dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        ring.classList.add("is-visible");
        dot.classList.add("is-visible");
        if (!running) { running = true; requestAnimationFrame(loop); }
      }, { passive: true });
      root.addEventListener("pointerleave", function () {
        ring.classList.remove("is-visible");
        dot.classList.remove("is-visible");
      });
      document.addEventListener("pointerover", function (event) {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const view = target.closest(".card-image");
        const link = target.closest("a, button, [role='button'], .filter-chip");
        ring.classList.toggle("is-view", Boolean(view));
        ring.classList.toggle("is-link", Boolean(link) && !view);
        dot.classList.toggle("is-hidden", Boolean(view));
        label.textContent = view ? "VER" : "";
      });
    }
  }
});
