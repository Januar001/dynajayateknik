/**
 * CV DYNA JAYA TEKNIK — Interactive Script (Galeri 32+ Foto, Lightbox, Peta Kirim, RFQ WA)
 */
(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  function buildWaUrl(message) {
    const num = (cfg.whatsappNumber || "6281233369897").replace(/[^0-9]/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }

  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3000);
  }

  // 1. Hydrate Config
  function hydrateConfig() {
    document.querySelectorAll("[data-bind-text]").forEach((el) => {
      const key = el.getAttribute("data-bind-text");
      if (cfg[key]) el.textContent = cfg[key];
    });

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const key = el.getAttribute("data-bind-href");
      if (cfg[key]) el.setAttribute("href", cfg[key]);
    });

    document.querySelectorAll("[data-bind-email]").forEach((el) => {
      if (cfg.email) {
        el.textContent = cfg.email;
        el.setAttribute("href", `mailto:${cfg.email}`);
      }
    });

    const iframe = document.getElementById("googleMapIframe");
    if (iframe && cfg.googleMapsEmbedUrl) {
      iframe.src = cfg.googleMapsEmbedUrl;
    }

    const hoursList = document.getElementById("hoursList");
    if (hoursList && Array.isArray(cfg.operatingHours)) {
      hoursList.innerHTML = cfg.operatingHours
        .map((row) => `<li><span>${row.days}</span><strong>${row.time}</strong></li>`)
        .join("");
    }

    document.querySelectorAll(".js-wa-link").forEach((link) => {
      const msg = cfg.defaultWaMessage || "Halo CV Dyna Jaya Teknik, saya ingin tanya jasa bubut/milling.";
      link.setAttribute("href", buildWaUrl(msg));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll(".js-wa-service").forEach((link) => {
      const svc = link.getAttribute("data-service") || "Jasa Bubut / Milling";
      const msg = `Halo CV Dyna Jaya Teknik (Buduran, Sidoarjo), saya ingin tanya estimasi untuk *${svc}*. Mohon infonya ya.`;
      link.setAttribute("href", buildWaUrl(msg));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    const yr = document.getElementById("currentYear");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  // 2. Header & Mobile Drawer
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileNav");

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("scrolled", window.scrollY > 18);
      },
      { passive: true }
    );

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.hidden;
        drawer.hidden = !open;
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
      });

      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.hidden = true;
          toggle.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  // 3. Galeri 32+ Hasil Kerja Asli + Filter Kategori + Lightbox Prev/Next + Direct WA Inquiry
  function initGallery() {
    const container = document.getElementById("mediaGallery");
    const tabs = document.querySelectorAll("[data-gallery-filter]");
    const moreWrap = document.getElementById("galleryMoreWrap");
    const toggleAllBtn = document.getElementById("galleryToggleAllBtn");

    const lightbox = document.getElementById("lightbox");
    const lbMedia = document.getElementById("lightboxMedia");
    const lbCat = document.getElementById("lightboxCat");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbSub = document.getElementById("lightboxSub");
    const lbWaBtn = document.getElementById("lightboxWaBtn");
    const lbClose = document.getElementById("lightboxClose");
    const lbBg = document.getElementById("lightboxCloseBg");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    const allItems = Array.isArray(cfg.workshopGallery) ? cfg.workshopGallery : [];
    if (!container || !allItems.length) return;

    let currentFilter = "all";
    let showAllInDefault = false;
    let currentVisibleList = [];
    let activeLightboxIndex = 0;

    function getFilteredItems() {
      if (currentFilter === "all") {
        if (showAllInDefault) {
          return allItems.filter((it) => it.type === "photo" || it.featured);
        }
        return allItems.filter((it) => it.featured);
      }
      return allItems.filter((it) => it.category === currentFilter);
    }

    function renderLightboxAt(index) {
      if (!currentVisibleList.length || !lightbox || !lbMedia) return;
      activeLightboxIndex = (index + currentVisibleList.length) % currentVisibleList.length;
      const item = currentVisibleList[activeLightboxIndex];

      lbMedia.innerHTML = "";
      if (lbCat) lbCat.textContent = item.categoryLabel || (item.type === "video" ? "Video Workshop" : "Hasil Kerja");
      if (lbTitle) lbTitle.textContent = item.title || "";
      if (lbSub) lbSub.textContent = item.subtitle || "";

      if (lbWaBtn) {
        if (item.type === "video" && !item.videoSrc) {
          lbWaBtn.textContent = "Buka di Google Maps";
          lbWaBtn.setAttribute("href", item.externalUrl || cfg.googleBusinessUrl || "#");
          lbWaBtn.classList.remove("btn-wa");
          lbWaBtn.classList.add("btn-primary");
        } else {
          const msg = `Halo CV Dyna Jaya Teknik, saya melihat contoh hasil kerja *${item.title}* di website dynajayateknik.web.id. Saya ingin tanya estimasi pembuatan komponen serupa.`;
          lbWaBtn.textContent = "Tanya Part Ini via WA";
          lbWaBtn.setAttribute("href", buildWaUrl(msg));
          lbWaBtn.classList.remove("btn-primary");
          lbWaBtn.classList.add("btn-wa");
        }
      }

      if (item.type === "video" && item.videoSrc) {
        const video = document.createElement("video");
        video.src = item.videoSrc;
        video.poster = item.thumb || "";
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        lbMedia.appendChild(video);
      } else if (item.type === "video") {
        const wrap = document.createElement("div");
        wrap.className = "lightbox-video-fallback";
        wrap.innerHTML = `
          <img src="${item.thumb}" alt="${item.title}" />
          <div class="lightbox-video-cta">
            <p>Video proses pengerjaan mesin tersedia di profil Google Maps resmi <strong>CV Dyna Jaya Teknik</strong>.</p>
            <a href="${item.externalUrl || cfg.googleBusinessUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Tonton Video di Google Maps
            </a>
          </div>
        `;
        lbMedia.appendChild(wrap);
      } else {
        const img = document.createElement("img");
        img.src = item.thumb;
        img.alt = item.title || "Hasil pengerjaan CV Dyna Jaya Teknik";
        lbMedia.appendChild(img);
      }

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      if (lbMedia) lbMedia.innerHTML = "";
      document.body.style.overflow = "";
    }

    function renderGrid() {
      currentVisibleList = getFilteredItems();
      container.innerHTML = "";

      currentVisibleList.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "media-card";
        btn.setAttribute("aria-label", item.title);

        const isVideo = item.type === "video";
        const badgeText = isVideo ? (item.duration || "Video") : (item.categoryLabel || "Hasil Kerja");

        btn.innerHTML = `
          <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
          <div class="media-card-shade"></div>
          <span class="media-badge ${isVideo ? "media-badge-video" : ""}">${badgeText}</span>
          ${
            isVideo
              ? `<span class="media-play-center" aria-hidden="true">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                 </span>`
              : ""
          }
          <div class="media-meta">
            <h3>${item.title}</h3>
            <p>${item.subtitle}</p>
          </div>
        `;

        btn.addEventListener("click", () => renderLightboxAt(idx));
        container.appendChild(btn);
      });

      if (moreWrap && toggleAllBtn) {
        const totalPhotoCount = allItems.filter((it) => it.type === "photo").length;
        if (currentFilter === "all" && totalPhotoCount > 11) {
          moreWrap.hidden = false;
          toggleAllBtn.textContent = showAllInDefault
            ? "Tampilkan Lebih Ringkas (Unggulan)"
            : `Tampilkan Semua ${totalPhotoCount} Hasil Kerja`;
        } else {
          moreWrap.hidden = true;
        }
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        currentFilter = tab.getAttribute("data-gallery-filter") || "all";
        showAllInDefault = false;
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderGrid();
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        showAllInDefault = !showAllInDefault;
        renderGrid();
      });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBg) lbBg.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => renderLightboxAt(activeLightboxIndex - 1));
    if (lbNext) lbNext.addEventListener("click", () => renderLightboxAt(activeLightboxIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightboxAt(activeLightboxIndex - 1);
      if (e.key === "ArrowRight") renderLightboxAt(activeLightboxIndex + 1);
    });

    renderGrid();
  }

  // 4. Interactive Nationwide Shipping Map
  function initShippingExplorer() {
    const selector = document.getElementById("regionSelector");
    const infoBox = document.getElementById("regionInfoBox");
    if (!selector || !infoBox) return;

    const data = {
      jawa: {
        title: "Jawa & Jabodetabek (Surabaya, Gresik, Pasuruan, Semarang, Cikarang, Karawang, Jakarta):",
        desc: "Estimasi 1–2 hari kerja via kargo darat (Baraka, Dakota, J&T Cargo, JNE JTR) atau bisa diambil langsung di workshop Buduran, Sidoarjo."
      },
      sumatera: {
        title: "Sumatera (Medan, Pekanbaru, Palembang, Lampung, Batam, Padang, Jambi):",
        desc: "Bisa via kargo darat-laut (Indah Logistik, JNE JTR, J&T Cargo) atau kargo udara Bandara Juanda untuk kebutuhan urgent pabrik sawit & industri."
      },
      kalimantan: {
        title: "Kalimantan (Balikpapan, Samarinda, Banjarmasin, Pontianak, Tarakan):",
        desc: "Pengiriman lancar lewat pelayaran langsung Tanjung Perak Surabaya — cocok untuk sparepart berat tambang & perkebunan dengan peti kayu."
      },
      sulawesi: {
        title: "Sulawesi (Makassar, Manado, Kendari, Palu, Morowali):",
        desc: "Tersedia kapal kargo laut LCL/kontainer maupun kargo udara langsung Surabaya–Makassar/Manado untuk kebutuhan smelter, industri & pelabuhan."
      },
      balinusra: {
        title: "Bali & Nusa Tenggara (Denpasar, Lombok, Mataram, Sumbawa, Kupang):",
        desc: "Kirim rutin lintas darat & penyeberangan 2–4 hari kerja dengan pengemasan anti-karat dan aman dari benturan."
      },
      papua: {
        title: "Maluku & Papua (Ambon, Sorong, Jayapura, Timika, Ternate):",
        desc: "Pengiriman ke Indonesia Timur lewat ekspedisi kapal laut terpercaya dari Surabaya maupun kargo udara dengan packing standar proyek."
      }
    };

    const buttons = selector.querySelectorAll(".region-btn");
    const routes = document.querySelectorAll(".route-line");
    const regions = document.querySelectorAll(".map-region");

    function selectRegion(key) {
      const item = data[key];
      if (!item) return;
      buttons.forEach((b) => b.classList.toggle("active", b.getAttribute("data-region") === key));
      routes.forEach((line) => {
        const r = line.getAttribute("data-route");
        const active = key === "papua" ? r === "papua" || r === "maluku" : r === key;
        line.classList.toggle("highlighted", active);
      });
      regions.forEach((reg) => {
        const mr = reg.getAttribute("data-map-region");
        const active = key === "papua" ? mr === "papua" || mr === "maluku" : mr === key;
        reg.classList.toggle("active-region", active);
      });
      infoBox.innerHTML = `<strong>${item.title}</strong><span>${item.desc}</span>`;
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => selectRegion(btn.getAttribute("data-region")));
    });

    regions.forEach((reg) => {
      reg.addEventListener("click", () => {
        const target = reg.getAttribute("data-click-region");
        if (target) selectRegion(target);
      });
    });

    selectRegion("jawa");
  }

  // 5. RFQ Form -> WhatsApp
  function initRfqForm() {
    const form = document.getElementById("rfqForm");
    const errEl = document.getElementById("rfqError");
    const copyBtn = document.getElementById("copyRfqBtn");
    if (!form) return;

    function buildSummary() {
      const name = (document.getElementById("rfqName")?.value || "").trim();
      const company = (document.getElementById("rfqCompany")?.value || "").trim() || "-";
      const service = document.getElementById("rfqService")?.value || "-";
      const material = document.getElementById("rfqMaterial")?.value || "-";
      const qty = (document.getElementById("rfqQty")?.value || "").trim() || "Belum ditentukan";
      const city = (document.getElementById("rfqCity")?.value || "").trim();
      const notes = (document.getElementById("rfqNotes")?.value || "").trim() || "-";

      if (!name || !city) {
        return { error: "Mohon isi Nama Anda dan Kota Tujuan Pengiriman terlebih dahulu." };
      }

      const text = [
        "Halo *CV Dyna Jaya Teknik* (Buduran, Sidoarjo),",
        "Saya ingin minta estimasi pengerjaan dari website *dynajayateknik.web.id*:",
        "",
        `• Nama: ${name}`,
        `• Perusahaan/Usaha: ${company}`,
        `• Layanan: ${service}`,
        `• Material: ${material}`,
        `• Jumlah (Qty): ${qty}`,
        `• Kota Tujuan: ${city}`,
        `• Keterangan: ${notes}`,
        "",
        "Mohon info perkiraan biaya dan lama pengerjaannya. Terima kasih."
      ].join("\n");

      return { text };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const res = buildSummary();
      if (res.error) {
        if (errEl) {
          errEl.textContent = res.error;
          errEl.hidden = false;
        }
        return;
      }
      if (errEl) errEl.hidden = true;
      window.open(buildWaUrl(res.text), "_blank", "noopener,noreferrer");
      showToast("Membuka WhatsApp dengan detail pesanan Anda...");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const res = buildSummary();
        if (res.error) {
          if (errEl) {
            errEl.textContent = res.error;
            errEl.hidden = false;
          }
          return;
        }
        if (errEl) errEl.hidden = true;
        try {
          await navigator.clipboard.writeText(res.text);
          showToast("Ringkasan pesanan berhasil disalin!");
        } catch {
          showToast("Silakan langsung klik Kirim ke WhatsApp.");
        }
      });
    }
  }

  // 6. FAQ Accordion
  function initFaq() {
    const items = document.querySelectorAll("#faqList .faq-item");
    items.forEach((item) => {
      const btn = item.querySelector(".faq-q");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const open = item.classList.contains("open");
        items.forEach((o) => {
          o.classList.remove("open");
          o.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        });
        if (!open) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    initNavigation();
    initGallery();
    initShippingExplorer();
    initRfqForm();
    initFaq();
  });
})();
