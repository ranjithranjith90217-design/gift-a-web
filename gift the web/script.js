// ==========================================
// Gift A Web - Order Modal & WhatsApp Script
// ==========================================

// Previous main website-la irundha number-ai use panniruken.
// Vera number na, country code-oda inga mattum maathikko.
// Example: 91 + WhatsApp number; +, space, dash vendam.
const WHATSAPP_NUMBER = "917402425900";

let currentPlan = "";
let lastFocusedElement = null;
let previousBodyOverflow = "";


// Open order modal
function openModal(planName) {
    const modal = document.getElementById("orderModal");

    if (!modal) {
        console.error("orderModal element not found.");
        return;
    }

    currentPlan = String(planName || "").trim();

    const selectedPlanText =
        document.getElementById("selectedPlanText");

    if (selectedPlanText) {
        selectedPlanText.textContent = currentPlan
            ? "Selected: " + currentPlan
            : "No plan selected";
    }

    lastFocusedElement = document.activeElement;
    previousBodyOverflow = document.body.style.overflow;

    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Modal open aanadhum first input-ku focus
    window.setTimeout(() => {
        const nameInput = document.getElementById("custName");
        if (nameInput) nameInput.focus();
    }, 50);
}


// Close order modal
function closeModal() {
    const modal = document.getElementById("orderModal");

    if (!modal || modal.classList.contains("hidden")) return;

    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");

    // Previous body overflow restore
    document.body.style.overflow = previousBodyOverflow;

    // Modal open panna button-kku focus return
    if (
        lastFocusedElement &&
        typeof lastFocusedElement.focus === "function"
    ) {
        lastFocusedElement.focus({ preventScroll: true });
    }
}


// Send order details to WhatsApp
function sendOrder(event) {
    // Form submit moolama call aana page reload aagama thadukkum
    if (event) event.preventDefault();

    const getFieldValue = (id, fallback) => {
        const field = document.getElementById(id);
        const value = field ? field.value.trim() : "";
        return value || fallback;
    };

    const name = getFieldValue("custName", "Friend");
    const forWho = getFieldValue("forWho", "Someone Special");
    const note = getFieldValue("custNote", "No extra notes");
    const selectedPlan = currentPlan || "Not selected";

    // Message-ai normal text-a build pannunga.
    // %0A, %20 maadhiri manual encoding thevai illa.
    const message = [
        "Hey Gift A Web! 🎁",
        "",
        "I want to order a surprise website!",
        `*Name:* ${name}`,
        `*Selected Plan:* ${selectedPlan}`,
        `*For:* ${forWho}`,
        `*Notes:* ${note}`
    ].join("\n");

    // Spaces, Tamil text, &, #, emoji ellam safe-a encode aagum
    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=` +
        encodeURIComponent(message);

    // Temporary link use panni safe-a new tab open panrom
    const whatsappLink = document.createElement("a");
    whatsappLink.href = whatsappURL;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";

    document.body.appendChild(whatsappLink);
    whatsappLink.click();
    whatsappLink.remove();

    closeModal();
}


// Keep keyboard focus inside the open modal
function trapModalFocus(event, modal) {
    if (event.key !== "Tab") return;

    const focusableElements = Array.from(
        modal.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), ' +
            'textarea:not([disabled]), select:not([disabled]), ' +
            '[tabindex]:not([tabindex="-1"])'
        )
    ).filter(element => element.offsetParent !== null);

    if (!focusableElements.length) return;

    const firstElement = focusableElements[0];
    const lastElement =
        focusableElements[focusableElements.length - 1];

    if (
        event.shiftKey &&
        document.activeElement === firstElement
    ) {
        event.preventDefault();
        lastElement.focus();
    } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
    ) {
        event.preventDefault();
        firstElement.focus();
    }
}


// Modal events initialize
function initializeOrderModal() {
    const modal = document.getElementById("orderModal");

    if (!modal) {
        console.error("orderModal element not found.");
        return;
    }

    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute(
        "aria-hidden",
        modal.classList.contains("hidden") ? "true" : "false"
    );

    // Modal veliya click panna close
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Escape key close + Tab focus trap
    document.addEventListener("keydown", event => {
        if (modal.classList.contains("hidden")) return;

        if (event.key === "Escape") {
            closeModal();
            return;
        }

        trapModalFocus(event, modal);
    });
}


// Script head-la load aanaalum, body mudiyil load aanaalum work aagum
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeOrderModal
    );
} else {
    initializeOrderModal();
}