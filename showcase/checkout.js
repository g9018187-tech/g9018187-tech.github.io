(() => {
  "use strict";

  const PLANS = {
    lite: { name: "Лайт", prices: { 1: 199, 3: 525, 6: 1050, 12: 2100 } },
    pro: { name: "Про", prices: { 1: 299, 3: 735, 6: 1470, 12: 2940 } },
    premium: { name: "Премиум", prices: { 1: 349, 3: 840, 6: 1680, 12: 3360 } },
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

  function formatPrice(value) {
    return value + " ₽";
  }

  function planPrice(plan, months) {
    return PLANS[plan].prices[months];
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
    if (priceNode) priceNode.textContent = formatPrice(price);
    if (periodNode) periodNode.textContent = PERIOD_SHORT[months];
    setPeriodButtons(card.querySelector(".period-picks"), months);
  }

  function paintModal() {
    const plan = PLANS[state.plan];
    const price = planPrice(state.plan, state.months);
    if (planEl) planEl.textContent = plan.name;
    if (periodEl) periodEl.textContent = PERIOD_LABEL[state.months];
    if (priceEl) priceEl.textContent = formatPrice(price);
    if (payBtn) payBtn.textContent = "Оплатить через СБП — " + formatPrice(price);
    if (modalPeriods) {
      modalPeriods.querySelectorAll("[data-months]").forEach((btn) => {
        const months = +btn.dataset.months;
        const label = btn.querySelector("b");
        if (label) label.textContent = formatPrice(planPrice(state.plan, months));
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

  if (payBtn) {
    payBtn.addEventListener("click", () => {
      if (stubEl) {
        stubEl.hidden = false;
        stubEl.focus?.();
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
})();
