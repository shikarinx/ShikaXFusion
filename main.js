/* =========================================
   L - AURA GANG | MAIN JAVASCRIPT
========================================= */

// Exact message the reward bot expects (emojis included)
const CLAIM_MESSAGE =
  "Hi! 🎮 Let’s claim my reward! Amazon Pay Gift Cards x Revenant x Pine Labs 🎁";

const CLAIM_PHONE = "919180134043";

// Official Aura Gang links
const AURA_LINKS = {
  claim: `https://api.whatsapp.com/send?phone=${CLAIM_PHONE}&text=${encodeURIComponent(CLAIM_MESSAGE)}`,

  whatsapp:
    "https://chat.whatsapp.com/J03gquESyHe4MVMhbOL6Bq?s=cl&p=a&iam=2",

  telegram:
    "https://t.me/+7HpLlgMG-nE0OTk1"
};

// Make links available to popup.js
window.AURA_LINKS = Object.freeze({ ...AURA_LINKS });

// Copy text to clipboard (modern API with legacy fallback)
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    // fall through to legacy method
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch (error) {
    return false;
  }
}

// Small on-screen notice
function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.cssText =
    "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);" +
    "max-width:90%;padding:12px 18px;border-radius:12px;background:#111;" +
    "color:#fff;font:14px/1.4 system-ui,sans-serif;text-align:center;" +
    "z-index:99999;box-shadow:0 6px 24px rgba(0,0,0,.35);";
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 6000);
}

document.addEventListener("DOMContentLoaded", () => {

  // Automatically update footer year
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Reward claim button
  const claimButton = document.getElementById("claimButton");

  if (claimButton) {
    claimButton.addEventListener("click", async (event) => {
      event.preventDefault();

      if (!AURA_LINKS.claim.trim()) {
        alert("The reward claim link will be added soon.");
        return;
      }

      // Copy the exact message first, so it can be pasted if emojis break
      const copied = await copyToClipboard(CLAIM_MESSAGE);

      window.open(
        AURA_LINKS.claim,
        "_blank",
        "noopener,noreferrer"
      );

      if (copied) {
        showToast(
          "If the message shows ? symbols, long-press the message box, tap Paste, then send."
        );
      }
    });
  }

  // Verify hero artwork
  const heroImage = document.querySelector(".hero-artwork");

  if (heroImage) {
    heroImage.addEventListener("error", () => {
      console.error(
        "Aura Gang: hero.png could not be loaded. Check its filename and location."
      );
    });
  }

  // Register service worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then((registration) => {
          console.log(
            "Aura Gang service worker registered:",
            registration.scope
          );
        })
        .catch((error) => {
          console.error(
            "Aura Gang service worker registration failed:",
            error
          );
        });
    });
  }

});