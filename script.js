/* =====================================================================
   TECHNOLOGY: Vanilla JavaScript (ES6+)
   Adds interactive behavior to the GuguBooks webpage without external libraries:
   - DOM Selection & Event Listeners to open/close the booking modal
   - Dynamic modal title switching ("15-Min Consultation" vs. "Cleanup Review")
   - Client-side Form Handling with instant confirmation feedback
   ===================================================================== */

// Wait until the HTML document has finished loading before attaching events
document.addEventListener("DOMContentLoaded", () => {
  // 1. Select key HTML elements (DOM References)
  const modal = document.getElementById("bookingModal");
  const modalTitle = document.getElementById("modalTitle");
  const closeModalBtn = document.getElementById("closeModal");
  const openModalButtons = document.querySelectorAll("[data-open-modal]");
  const modalForm = document.getElementById("modalForm");
  const modalMsg = document.getElementById("modalMsg");
  const cleanupForm = document.getElementById("cleanupForm");
  const cleanupMsg = document.getElementById("cleanupMsg");

  // 2. Open the popup modal when any "Schedule Now" or "Request Cleanup" button is clicked
  openModalButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.getAttribute("data-open-modal");

      // Customize the popup heading based on which button the visitor clicked
      if (mode === "cleanup") {
        modalTitle.textContent = "Request a Bookkeeping Cleanup Review";
      } else {
        modalTitle.textContent = "Schedule a Free 15-Min Consultation";
      }

      modalMsg.textContent = "";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  // 3. Helper function to close the modal
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  // Close when clicking the "X" button
  closeModalBtn.addEventListener("click", closeModal);

  // Close when clicking the dark backdrop outside the white modal box
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Close when pressing the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // 4. Handle popup booking form submission
  modalForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevents the browser from reloading the page
    const clientName = modalForm.elements["clientName"].value.trim();
    const preferredDate = modalForm.elements["preferredDate"].value;

    modalMsg.textContent = `Thank you, ${clientName}! Your request for ${preferredDate} has been received. We will confirm via email shortly.`;
    modalForm.reset();
  });

  // 5. Handle inline "Request a Cleanup Review" form submission
  cleanupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = cleanupForm.elements["name"].value.trim();

    cleanupMsg.textContent = `Thank you, ${name}! Our team will review your request and follow up within 1 business day.`;
    cleanupForm.reset();
  });
});
