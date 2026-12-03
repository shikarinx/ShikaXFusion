
/* =================================
   L - AURA GANG | POPUP CONTROLLER
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("communityPopup");
  const closeButton = document.getElementById("popupClose");
  const dismissButton = document.getElementById("popupDismiss");
  const backdrop = popup?.querySelector(".popup-backdrop");

  const countdownElement = document.getElementById("countdown");
  const progressBar = document.getElementById("timerProgress");

  const whatsappButton = document.getElementById("whatsappButton");
  const telegramButton = document.getElementById("telegramButton");

  if (!popup) {
    console.warn("Aura Gang popup element was not found.");
    return;
  }

  const DURATION = 30;
  let remaining = DURATION;
  let interval = null;
  let popupClosed = false;

  // Apply community links from main.js
  const links = window.AURA_LINKS || {};

  if (whatsappButton && links.whatsapp) {
    whatsappButton.href = links.whatsapp;
    whatsappButton.target = "_blank";
    whatsappButton.rel = "noopener noreferrer";
  }

  if (telegramButton && links.telegram) {
    telegramButton.href = links.telegram;
    telegramButton.target = "_blank";
    telegramButton.rel = "noopener noreferrer";
  }

  // Update countdown display
  function updateTimer() {
    if (countdownElement) {
      countdownElement.textContent = remaining;
    }

    if (progressBar) {
      const percentage = (remaining / DURATION) * 100;
      progressBar.style.width = `${percentage}%`;
    }
  }

  // Close popup
  function closePopup() {
    if (popupClosed) return;

    popupClosed = true;

    popup.classList.remove("is-visible");
    popup.setAttribute("aria-hidden", "true");

    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  // Start countdown
  function startCountdown() {
    remaining = DURATION;
    updateTimer();

    interval = setInterval(() => {
      remaining -= 1;
      updateTimer();

      if (remaining <= 0) {
        closePopup();
      }
    }, 1000);
  }

  // Show popup
  function showPopup() {
    if (popupClosed) return;

    popup.classList.add("is-visible");
    popup.setAttribute("aria-hidden", "false");

    startCountdown();
  }

  // Close button
  closeButton?.addEventListener("click", closePopup);

  // Dismiss button
  dismissButton?.addEventListener("click", closePopup);

  // Click outside popup
  backdrop?.addEventListener("click", closePopup);

  // Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && popup.classList.contains("is-visible")) {
      closePopup();
    }
  });

  // Show popup after one second
  setTimeout(showPopup, 1000);
});
