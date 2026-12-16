document.querySelectorAll(".service-card").forEach((card) => {
  const front = card.querySelector(".service-card__front");
  const back = card.querySelector(".service-card__back");
  const buttons = card.querySelectorAll(".service-card__toggle");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");

      front.inert = flipped;
      front.setAttribute("aria-hidden", flipped);
      back.inert = !flipped;
      back.setAttribute("aria-hidden", !flipped);
      buttons.forEach((toggle) => {
        toggle.setAttribute("aria-expanded", flipped);
      });
      buttons[flipped ? 1 : 0].focus();
    });
  });
});
