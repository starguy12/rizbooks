/* =====================================================================
   TECHNOLOGY: Vanilla JavaScript (ES6+)
   Adds interactive behavior to the GuguBooks webpage without external libraries:
   - DOM Selection & Event Listeners to open/close the cleanup modal
   - Web3Forms API integration to email form submissions directly to your inbox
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

  // 2. Open the popup modal when the "Request Cleanup" button is clicked
  openModalButtons.forEach((button) => {
    button.addEventListener("click", () => {
      modalTitle.textContent = "Request a Bookkeeping Cleanup Review";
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

  // 4. Helper function to send form submissions to your email via Web3Forms
  async function sendToWeb3Forms(form, msgEl, successText) {
    msgEl.textContent = "Sending...";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form)
      });
      const data = await response.json();

      if (data.success) {
        msgEl.textContent = successText;
        form.reset();
      } else {
        msgEl.textContent = "Unable to send. Please email info@gugobooks.com directly.";
      }
    } catch (error) {
      msgEl.textContent = "Network error. Please email info@gugobooks.com directly.";
    }
  }

  // 5. Handle popup Cleanup Review form submission
  modalForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevents the browser from reloading the page
    const clientName = modalForm.elements["clientName"].value.trim();

    sendToWeb3Forms(
      modalForm,
      modalMsg,
      `Thank you, ${clientName}! Your request has been emailed to our team.`
    );
  });

  // 6. Handle inline "Request a Cleanup Review" form submission
  cleanupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = cleanupForm.elements["name"].value.trim();

    sendToWeb3Forms(
      cleanupForm,
      cleanupMsg,
      `Thank you, ${name}! Our team will review your request and follow up within 1 business day.`
    );
  });
});
