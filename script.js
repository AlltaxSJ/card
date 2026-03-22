(function () {
  const card = document.getElementById("card");
  const inner = card?.querySelector(".card__inner");
  const toast = document.getElementById("toast");
  const copyButtons = document.querySelectorAll("[data-copy]");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (inner && !prefersReducedMotion) {
    const maxTilt = 8;

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-py * maxTilt).toFixed(2);
      const ry = (px * maxTilt).toFixed(2);
      inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      inner.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast("이메일 주소를 복사했습니다.");
      } catch {
        showToast("복사에 실패했습니다. 주소를 직접 선택해 주세요.");
      }
    });
  });
})();
