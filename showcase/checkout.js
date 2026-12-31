(() => {
  "use strict";

  const PLANS = {
    lite: { name: "Лайт", prices: { 1: 199, 3: 525, 6: 1050, 12: 2100 } },
    pro: { name: "Про", prices: { 1: 299, 3: 735, 6: 1470, 12: 2940 } },
  };
  const PERIOD_LABEL = { 1: "1 месяц", 3: "3 месяца", 6: "6 месяцев", 12: "12 месяцев" };
  const PERIOD_SHORT = { 1: "/ 1 месяц", 3: "/ 3 месяца", 6: "/ 6 месяцев", 12: "/ 12 месяцев" };

  const checkout = document.getElementById("checkout");
  if (!checkout) return;

  const dialog = checkout.querySelector(".checkout-dialog");
  const planEl = document.getElementById("checkoutPlan");
  const periodEl = document.getElementById("checkoutPeriod");
  const priceEl = document.getElementById("checkoutPrice");
  const payBtn = document.getElementById("checkoutPay");
  const stubEl = document.getElementById("checkoutStub");
  const emailEl = document.getElementById("checkoutEmail");
  const modalPeriods = document.getElementById("checkoutPeriods");
  const cards = [...document.querySelectorAll(".plan[data-plan]")];

  const state = { plan: "lite", months: 1, lastFocus: null };

  let serverPricing = null;
  let pricingLoading = false;
  const regularNote = "Актуальные цены: Лайт — 199 ₽ / 1 мес, 525 ₽ / 3 мес, 1050 ₽ / 6 мес, 2100 ₽ / 12 мес. Про — 299 ₽ / 1 мес, 735 ₽ / 3 мес, 1470 ₽ / 6 мес, 2940 ₽ / 12 мес. Оплата через СБП.";

  function promoActive() {
    const now = Date.now();
    return now >= Date.parse("2026-12-31T00:00:00+03:00") && now < Date.parse("2027-02-15T00:00:00+03:00");
  }

  function formatPrice(value) {
    return value + " ₽";
  }

  function serverItem(plan, months) {
    if (!serverPricing || serverPricing.promo.active !== promoActive()) return null;
    return serverPricing.tiers?.[plan === "lite" ? "light" : plan]?.periods?.[String(months)] || null;
  }

  function regularPrice(plan, months) {
    const item = serverItem(plan, months);
    return item && Number.isFinite(item.old_rub) ? item.old_rub : PLANS[plan].prices[months];
  }

  function planPrice(plan, months) {
    const item = serverItem(plan, months);
    if (item && Number.isFinite(item.rub)) return item.rub;
    const regular = PLANS[plan].prices[months];
    return promoActive() ? Math.floor(regular * 40 / 100) : regular;
  }

  function priceHtml(old, current, currency, oldStyle) {
    const suffix = " " + (currency || "₽");
    return promoActive()
      ? '<s style="opacity:.6;margin-right:5px;' + (oldStyle || "") + '">' + old + suffix + '</s>' + current + suffix
      : current + suffix;
  }

  function paintPricingTexts() {
    const active = promoActive();
    document.querySelectorAll("[data-xv-promo]").forEach((el) => { el.hidden = !active; });
    const footer = document.querySelector(".footer-tariffs");
    if (footer) {
      footer.textContent = "Тарифы: Лайт — от " + planPrice("lite", 1) + " ₽ · Про — от " +
        planPrice("pro", 1) + " ₽" + (active ? " (скидка 60% до 14.02)" : "") + " · оплата через СБП";
    }
    const noteNode = document.querySelector(".tariff-note");
    if (noteNode) {
      if (!active) {
        noteNode.textContent = regularNote;
      } else {
        const parts = ["lite", "pro"].map((plan) =>
          PLANS[plan].name + " — " + [1, 3, 6, 12].map((months) =>
            priceHtml(regularPrice(plan, months), planPrice(plan, months)) + " / " + months + " мес"
          ).join(", ") + "."
        );
        noteNode.innerHTML = "Актуальные цены (скидка 60% до 14 февраля 2027): " + parts.join(" ") + " Оплата через СБП.";
      }
    }
  }

  function setPeriodButtons(root, months) {
    if (!root) return;
    root.querySelectorAll("[data-months]").forEach((btn) => {
      const on = +btn.dataset.months === months;
      btn.setAttribute("aria-checked", on ? "true" : "false");
      btn.classList.toggle("on", on);
    });
  }

  function paintCard(card) {
    const plan = card.dataset.plan;
    const months = +card.dataset.months || 1;
    const price = planPrice(plan, months);
    const priceNode = card.querySelector("[data-plan-price]");
    const periodNode = card.querySelector("[data-plan-period]");
    if (priceNode) priceNode.innerHTML = priceHtml(regularPrice(plan, months), price, "₽", "font-size:.38em;font-weight:400;white-space:nowrap;");
    if (periodNode) periodNode.textContent = PERIOD_SHORT[months];
    card.querySelectorAll(".period-picks [data-months]").forEach((btn) => {
      const m = +btn.dataset.months;
      const label = btn.querySelector("b");
      if (label) label.innerHTML = priceHtml(regularPrice(plan, m), planPrice(plan, m), "₽", "font-size:.8em;");
    });
    const starsNode = card.querySelector(".stars");
    if (starsNode) {
      const item = serverItem(plan, 1);
      const oldStars = item && Number.isFinite(item.old_stars) ? item.old_stars : (plan === "lite" ? 120 : 168);
      const stars = item && Number.isFinite(item.stars) ? item.stars : (promoActive() ? Math.floor(oldStars * 40 / 100) : oldStars);
      starsNode.innerHTML = "или " + priceHtml(oldStars, stars, "⭐") + " в месяц";
    }
    setPeriodButtons(card.querySelector(".period-picks"), months);
  }

  function paintModal() {
    const plan = PLANS[state.plan];
    const price = planPrice(state.plan, state.months);
    if (planEl) planEl.textContent = plan.name;
    if (periodEl) periodEl.textContent = PERIOD_LABEL[state.months];
    if (priceEl) priceEl.innerHTML = priceHtml(regularPrice(state.plan, state.months), price);
    if (payBtn) payBtn.textContent = "Оплатить через СБП — " + formatPrice(price);
    if (modalPeriods) {
      modalPeriods.querySelectorAll("[data-months]").forEach((btn) => {
        const months = +btn.dataset.months;
        const label = btn.querySelector("b");
        if (label) label.innerHTML = priceHtml(regularPrice(state.plan, months), planPrice(state.plan, months), "₽", "font-size:.8em;");
      });
      setPeriodButtons(modalPeriods, state.months);
    }
  }

  function hideStub() {
    if (stubEl) stubEl.hidden = true;
  }

  function selectCardPeriod(card, months) {
    card.dataset.months = String(months);
    paintCard(card);
    if (!checkout.hidden && state.plan === card.dataset.plan) {
      state.months = months;
      hideStub();
      paintModal();
    }
  }

  function openCheckout(plan, months) {
    state.plan = PLANS[plan] ? plan : "lite";
    state.months = PERIOD_LABEL[months] ? months : 1;
    state.lastFocus = document.activeElement;
    hideStub();
    paintModal();
    checkout.hidden = false;
    document.body.classList.add("checkout-open");
    requestAnimationFrame(() => {
      checkout.classList.add("open");
      if (dialog) dialog.focus();
    });
  }

  function closeCheckout() {
    if (checkout.hidden) return;
    checkout.classList.remove("open");
    document.body.classList.remove("checkout-open");
    hideStub();
    const finish = () => {
      checkout.hidden = true;
      if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
    };
    window.setTimeout(finish, 220);
  }

  cards.forEach((card) => {
    paintCard(card);
    card.querySelectorAll(".period-picks [data-months]").forEach((btn) => {
      btn.addEventListener("click", () => selectCardPeriod(card, +btn.dataset.months));
    });
  });

  document.querySelectorAll("[data-open-checkout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-open-checkout");
      const card = document.querySelector('.plan[data-plan="' + plan + '"]');
      const months = card ? +card.dataset.months || 1 : 1;
      openCheckout(plan, months);
    });
  });

  if (modalPeriods) {
    modalPeriods.querySelectorAll("[data-months]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.months = +btn.dataset.months;
        const card = document.querySelector('.plan[data-plan="' + state.plan + '"]');
        if (card) {
          card.dataset.months = String(state.months);
          paintCard(card);
        }
        hideStub();
        paintModal();
      });
    });
  }

  checkout.querySelectorAll("[data-checkout-close]").forEach((el) => {
    el.addEventListener("click", closeCheckout);
  });

  function showCheckoutNotice(text, isError) {
    if (!stubEl) return;
    stubEl.textContent = text;
    stubEl.style.color = isError ? "#ff8a8a" : "";
    stubEl.hidden = false;
    stubEl.focus?.();
  }

  let payPending = false;
  if (payBtn) {
    payBtn.addEventListener("click", async () => {
      if (payPending) return;
      const email = emailEl ? emailEl.value.trim() : "";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
        showCheckoutNotice("Укажите корректный email для получения чека и создания платежа.", true);
        emailEl?.focus?.();
        return;
      }
      let token = "";
      try {
        token = localStorage.getItem("xvigay_web_token") || "";
      } catch {}
      if (!token) {
        showCheckoutNotice(
          "Чтобы оплатить на сайте, сначала войдите в «Личный кабинет» (кнопка вверху страницы) или оформите подписку прямо в боте @Xvigay.",
          false
        );
        return;
      }
      payPending = true;
      const prevLabel = payBtn.textContent;
      payBtn.disabled = true;
      payBtn.textContent = "Создаём платёж…";
      hideStub();
      try {
        const resp = await fetch("https://168-113-158-129.sslip.io/api/pay/platega", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
          },
          body: JSON.stringify({
            tier: state.plan === "lite" ? "light" : state.plan,
            months: state.months,
            email,
            return_url: window.location.href,
            source: "site",
          }),
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.status === 401) {
          showCheckoutNotice("Сессия истекла — войдите заново в «Личный кабинет» и повторите оплату.", true);
          return;
        }
        if (!resp.ok || !data.url) {
          showCheckoutNotice(data.detail || "Не удалось создать платёж. Попробуйте позже или оплатите в боте @Xvigay.", true);
          return;
        }
        window.location.href = data.url;
      } catch {
        showCheckoutNotice("Нет связи с сервером. Попробуйте ещё раз или оплатите в боте @Xvigay.", true);
      } finally {
        payPending = false;
        payBtn.disabled = false;
        payBtn.textContent = prevLabel;
      }
    });
  }

  addEventListener("keydown", (e) => {
    if (checkout.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeCheckout();
      return;
    }
    if (e.key !== "Tab" || !dialog) return;
    const focusable = [...dialog.querySelectorAll("a,button,input,textarea,select,[tabindex]:not([tabindex='-1'])")]
      .filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  if (emailEl) {
    emailEl.addEventListener("input", hideStub);
  }

  function repaintPricing() {
    cards.forEach(paintCard);
    paintModal();
    paintPricingTexts();
  }

  function loadPricing() {
    if (pricingLoading) return;
    pricingLoading = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    fetch("https://168-113-158-129.sslip.io/api/prices", { cache: "no-store", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then((data) => {
        if (data && data.promo && typeof data.promo.active === "boolean" && data.tiers) {
          serverPricing = data;
          repaintPricing();
        }
      })
      .catch(() => {})
      .finally(() => {
        window.clearTimeout(timer);
        pricingLoading = false;
      });
  }

  let lastPricingState = promoActive();
  repaintPricing();
  loadPricing();
  function checkPricingTime() {
    const active = promoActive();
    if (active !== lastPricingState || (serverPricing && serverPricing.promo.active !== active)) {
      lastPricingState = active;
      repaintPricing();
      loadPricing();
    }
  }
  window.setInterval(checkPricingTime, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      checkPricingTime();
      loadPricing();
    }
  });
})();
