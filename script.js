/* ============================================================
   LIN ZHIYUAN — interactions
   ============================================================ */

(() => {
  "use strict";

  const EMAIL = "hello@linzhiyuan.design";
  const PHONE = "+86 138 0000 6666";
  const WEBSITE = "https://linzhiyuan.design";

  const root = document.documentElement;
  const body = document.body;
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const contactSection = document.getElementById("contact");
  const clock = document.getElementById("clock");
  const toast = document.getElementById("toast");
  const card = document.getElementById("businessCard");
  const cardTilt = document.getElementById("cardTilt");
  const cardStage = document.getElementById("cardStage");
  const flipBtn = document.getElementById("flipCard");
  const flipLabel = flipBtn ? flipBtn.querySelector(".flip-label") : null;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ── Live Shanghai clock ──────────────────────────────────── */

  const clockFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const updateClock = () => {
    if (!clock) return;
    clock.textContent = `SHANGHAI · ${clockFormatter.format(new Date())}`;
  };

  updateClock();
  window.setInterval(updateClock, 15000);

  /* ── Header & scroll progress ─────────────────────────────── */

  let scrollTicking = false;

  const onScroll = () => {
    if (scrollTicking) return;

    scrollTicking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;

      if (progress) progress.style.transform = `scaleX(${ratio})`;
      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
        const headerHeight = header.getBoundingClientRect().height;
        const contactTop = contactSection
          ? contactSection.getBoundingClientRect().top
          : Infinity;
        header.classList.toggle("on-light", contactTop <= headerHeight + 70);
      }

      scrollTicking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Reveal on scroll ────────────────────────────────────── */

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  revealItems.forEach((item, index) => {
    if (item.classList.contains("project")) {
      const siblings = Array.from(item.parentElement.querySelectorAll(".project"));
      item.style.setProperty("--reveal-delay", `${siblings.indexOf(item) * 90}ms`);
    } else if (item.closest(".contact-inner")) {
      item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
    }
  });

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ── Toast ───────────────────────────────────────────────── */

  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  /* ── Copy email ──────────────────────────────────────────── */

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  };

  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", async (event) => {
      event.stopPropagation();

      try {
        await copyText(EMAIL);
        showToast(`邮箱已复制 — ${EMAIL}`);
        if (button.classList.contains("btn")) {
          const label = button.querySelector(".btn-label");
          if (label) {
            const original = label.textContent;
            label.textContent = "已复制";
            window.setTimeout(() => {
              label.textContent = original;
            }, 1800);
          }
        }
      } catch (error) {
        showToast(`复制失败，请直接联系 ${EMAIL}`);
      }
    });
  });

  /* ── Download vCard ──────────────────────────────────────── */

  const buildVCard = () => {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:林;知远;;;",
      "FN:林知远",
      "ORG:独立设计师 / Independent Designer",
      "TITLE:Brand Designer & Creative Developer",
      `TEL;TYPE=CELL,VOICE:${PHONE.replace(/\s/g, "")}`,
      `EMAIL;TYPE=INTERNET,WORK:${EMAIL}`,
      `URL:${WEBSITE}`,
      "ADR;TYPE=WORK:;;上海市徐汇区衡山路;上海;;200030;中国",
      "NOTE:品牌设计 · 数字体验 · 创意开发",
      "END:VCARD"
    ];

    return lines.join("\r\n");
  };

  const saveContact = () => {
    const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "林知远-Lin-Zhiyuan.vcf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("名片已保存，打开文件即可导入通讯录");
  };

  document.querySelectorAll("[data-save]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      saveContact();
    });
  });

  /* ── Share ───────────────────────────────────────────────── */

  document.querySelectorAll("[data-share]").forEach((button) => {
    button.addEventListener("click", async (event) => {
      event.stopPropagation();

      const shareData = {
        title: "林知远 — Brand Designer & Creative Developer",
        text: "认识一下林知远：品牌设计师与创意开发者。",
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (error) {
          if (error && error.name !== "AbortError") {
            showToast("分享未完成，可以复制浏览器地址");
          }
        }
        return;
      }

      try {
        await copyText(window.location.href);
        showToast("页面链接已复制");
      } catch (error) {
        showToast("请复制浏览器地址分享");
      }
    });
  });

  /* ── Card flip ───────────────────────────────────────────── */

  let flipped = false;

  const setFlipped = (next) => {
    flipped = next;
    if (card) card.classList.toggle("is-flipped", flipped);
    if (flipBtn) flipBtn.setAttribute("aria-pressed", String(flipped));
    if (flipLabel) flipLabel.textContent = flipped ? "翻回正面" : "翻转名片";
    if (card) {
      card.setAttribute(
        "aria-label",
        flipped
          ? "林知远的数字名片背面，包含邮箱、电话与社交方式"
          : "林知远的数字名片，点击翻转按钮查看联系方式"
      );
    }
  };

  if (flipBtn) {
    flipBtn.addEventListener("click", () => setFlipped(!flipped));
  }

  if (card) {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      if (window.getSelection().toString()) return;
      setFlipped(!flipped);
    });
  }

  /* ── Card tilt ───────────────────────────────────────────── */

  if (cardStage && cardTilt && finePointer.matches && !reducedMotion.matches) {
    let tiltFrame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const renderTilt = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      cardTilt.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;

      if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
        tiltFrame = window.requestAnimationFrame(renderTilt);
      } else {
        tiltFrame = 0;
      }
    };

    const startTilt = () => {
      if (!tiltFrame) tiltFrame = window.requestAnimationFrame(renderTilt);
    };

    cardStage.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;

      const rect = cardStage.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      targetY = (px - 0.5) * 14;
      targetX = (0.5 - py) * 12;

      cardTilt.classList.add("is-tilting");
      startTilt();
    });

    cardStage.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      cardTilt.classList.remove("is-tilting");
      startTilt();
    });
  }

  /* ── Magnetic buttons ────────────────────────────────────── */

  if (finePointer.matches && !reducedMotion.matches) {
    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.24;
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });

      element.addEventListener("pointerleave", () => {
        element.style.transform = "";
      });
    });
  }

  /* ── Custom cursor ───────────────────────────────────────── */

  if (finePointer.matches) {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");

    if (dot && ring) {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;

      const setDot = (x, y) => {
        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      };

      const renderCursor = () => {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        window.requestAnimationFrame(renderCursor);
      };

      setDot(mouseX, mouseY);
      renderCursor();

      window.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerType !== "mouse") return;

          mouseX = event.clientX;
          mouseY = event.clientY;
          setDot(mouseX, mouseY);
          body.classList.add("has-pointer");

          const interactive = event.target.closest("a, button, .project, .card");
          ring.classList.toggle("is-active", Boolean(interactive));
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", () => body.classList.remove("has-pointer"));
      document.addEventListener("mouseenter", () => body.classList.add("has-pointer"));

      window.addEventListener("blur", () => body.classList.remove("has-pointer"));
    }
  }

  /* ── Keep visual motion inside its bounds ────────────────── */

  const syncMotionPreference = () => {
    if (reducedMotion.matches && cardTilt) {
      cardTilt.style.transform = "";
    }
  };

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", syncMotionPreference);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(syncMotionPreference);
  }

  root.classList.add("is-ready");
})();
