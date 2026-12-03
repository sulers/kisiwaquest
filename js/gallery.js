// =============================================
// MOBILE MENU
// =============================================
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// =============================================
// LAYOUT SWITCHER (MOSAIC vs UNIFORM GRID)
// =============================================
const galleryGrid = document.getElementById("galleryGrid");
document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".view-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const isMosaic = btn.dataset.layout === "mosaic";
    galleryGrid.classList.toggle("is-mosaic", isMosaic);
    galleryGrid.classList.toggle("is-uniform", !isMosaic);
  });
});

// =============================================
// SCROLL REVEAL OBSERVER
// =============================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -40px 0px", threshold: 0.08 },
);

// =============================================
// EDITORIAL BENTO GALLERY (1.jpg -> 100.jpg)
// =============================================
const TOTAL_IMAGES = 100;
const IMAGE_FOLDER = "./images/";
const IMAGE_EXT = ".jpg";

const galleryCount = document.getElementById("galleryCount");
const loadedItems = [];

function updateCounter() {
  galleryCount.textContent = `${loadedItems.length} Captured Moments`;
}

// Rhythm pattern for editorial feature tiles in Mosaic mode
function getTileClass(index) {
  if (index % 14 === 1) return "tile-featured"; // 2x2 hero tile
  if (index % 9 === 4) return "tile-wide"; // 2x1 panorama tile
  if (index % 7 === 3) return "tile-tall"; // 1x2 portrait tile
  return "";
}

const fragment = document.createDocumentFragment();

for (let i = 1; i <= TOTAL_IMAGES; i++) {
  const src = `${IMAGE_FOLDER}${i}${IMAGE_EXT}`;
  const padNum = String(i).padStart(2, "0");

  const item = document.createElement("button");
  item.type = "button";
  item.className = `gallery-card ${getTileClass(i)}`.trim();
  item.setAttribute("aria-label", `Open Zanzibar moment ${padNum}`);

  const img = document.createElement("img");
  img.src = src;
  img.alt = `Kisiwa Quest Zanzibar and Safari moment ${padNum}`;
  img.loading = "lazy";
  img.decoding = "async";

  // Smooth hover overlay with number tag & expand icon
  const overlay = document.createElement("div");
  overlay.className = "gallery-card-overlay";
  overlay.innerHTML = `
          <span class="gallery-num">Moment #${padNum}</span>
          <span class="gallery-expand"><i class="fas fa-expand-alt"></i></span>
        `;

  img.addEventListener("load", () => {
    loadedItems.push({ num: i, padNum, src });
    loadedItems.sort((a, b) => a.num - b.num);
    updateCounter();
  });

  img.addEventListener("error", () => {
    item.remove();
    updateCounter();
  });

  item.addEventListener("click", () => openLightbox(i));

  item.append(img, overlay);
  fragment.appendChild(item);
  revealObserver.observe(item);
}

galleryGrid.appendChild(fragment);

// =============================================
// LIGHTBOX WITH FILMSTRIP THUMBNAILS
// =============================================
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbStrip = document.getElementById("lbStrip");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
let currentIndex = 0;

function buildFilmstrip() {
  lbStrip.innerHTML = "";
  loadedItems.forEach((item, idx) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "lb-thumb";
    thumb.setAttribute("aria-label", `View moment ${item.padNum}`);
    thumb.innerHTML = `<img src="${item.src}" alt="" loading="lazy" />`;
    thumb.addEventListener("click", () => {
      currentIndex = idx;
      renderLightbox();
    });
    lbStrip.appendChild(thumb);
  });
}

function renderLightbox() {
  if (!loadedItems.length) return;
  const current = loadedItems[currentIndex];
  lbImg.src = current.src;
  lbImg.alt = `Moment ${current.padNum} in Zanzibar`;
  lbCaption.textContent = `Moment #${current.padNum}  •  ${currentIndex + 1} / ${loadedItems.length}`;

  const thumbs = lbStrip.querySelectorAll(".lb-thumb");
  thumbs.forEach((t, idx) => {
    const active = idx === currentIndex;
    t.classList.toggle("active", active);
    if (active) {
      t.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  });
}

function openLightbox(imageNumber) {
  if (lbStrip.children.length !== loadedItems.length) {
    buildFilmstrip();
  }
  const idx = loadedItems.findIndex((x) => x.num === imageNumber);
  if (idx === -1) return;
  currentIndex = idx;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  renderLightbox();
}

function closeLightbox() {
  lightbox.hidden = true;
  lbImg.src = "";
  document.body.style.overflow = "";
}

function stepLightbox(dir) {
  if (!loadedItems.length) return;
  currentIndex = (currentIndex + dir + loadedItems.length) % loadedItems.length;
  renderLightbox();
}

lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => stepLightbox(-1));
lbNext.addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

// =============================================
// GOOGLE TRANSLATE
// =============================================
const gtBarWrapper = document.getElementById("gtBarWrapper");
const gtLangLabel = document.getElementById("gtLangLabel");
const gtCloseBtn = document.getElementById("gtCloseBtn");
const translateBtn = document.getElementById("translateBtn");
const translateDropdown = document.getElementById("translateDropdown");
const langButtons = translateDropdown.querySelectorAll("button");

const langNames = { en: "English", fr: "Français", de: "Deutsch" };

function showTranslateBar(lang) {
  gtLangLabel.textContent = langNames[lang] || "English";
  gtBarWrapper.classList.add("active");
}

function switchLanguage(lang) {
  const cookieValue = lang === "en" ? "" : "/en/" + lang;
  document.cookie = "googtrans=" + cookieValue + "; path=/";
  if (window.location.hostname) {
    document.cookie =
      "googtrans=" +
      cookieValue +
      "; path=/; domain=" +
      window.location.hostname;
  }
  window.location.reload();
}

function checkTranslationStatus() {
  const cookies = document.cookie.split(";");
  let foundLang = "en";
  cookies.forEach((c) => {
    if (c.trim().startsWith("googtrans=")) {
      const val = c.split("=")[1];
      if (val && val.startsWith("/en/")) {
        const parts = val.split("/");
        if (parts.length >= 3) foundLang = parts[2];
      }
    }
  });

  langButtons.forEach((b) => {
    b.classList.toggle(
      "active-lang",
      b.getAttribute("data-lang") === foundLang,
    );
  });

  if (foundLang !== "en") {
    showTranslateBar(foundLang);
  } else {
    gtBarWrapper.classList.remove("active");
  }
}

translateBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  translateDropdown.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (
    !e.target.closest("#translateBtn") &&
    !e.target.closest(".translate-dropdown")
  ) {
    translateDropdown.classList.remove("open");
  }
});

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang");
    translateDropdown.classList.remove("open");
    if (lang === "en") {
      document.cookie =
        "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      if (window.location.hostname) {
        document.cookie =
          "googtrans=; path=/; domain=" +
          window.location.hostname +
          "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
      window.location.reload();
      return;
    }
    switchLanguage(lang);
  });
});

gtCloseBtn.addEventListener("click", () => {
  document.cookie = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  if (window.location.hostname) {
    document.cookie =
      "googtrans=; path=/; domain=" +
      window.location.hostname +
      "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  }
  window.location.reload();
});

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages: "en,fr,de",
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
      autoDisplay: false,
    },
    "google_translate_element",
  );
  setTimeout(checkTranslationStatus, 500);
}

window.addEventListener("load", () => {
  setTimeout(checkTranslationStatus, 1000);
});
