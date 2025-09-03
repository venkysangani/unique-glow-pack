//welcome page 


/* =========================================
   WELCOME MODAL LOGIC
   - Shows on first page load
   - "Don’t show again" persists in localStorage
   - ESC / backdrop click / X closes
   - Auto-closes when CTA links are clicked
   ========================================= */

(function initWelcomeModal() {
  const backdrop = document.getElementById('welcome-backdrop');
  if (!backdrop) return;

  const modal = backdrop.querySelector('.welcome-modal');
  const closeBtn = backdrop.querySelector('.welcome-close');
  const dontShowAgain = document.getElementById('dont-show-again');

  // Focusable elements inside the modal (for basic focus trapping)
  const focusableSelectors = [
    '.welcome-close',
    '.welcome-actions a',
    '#dont-show-again'
  ];
  const getFocusable = () =>
    modal.querySelectorAll(focusableSelectors.join(','));

  const LS_KEY = 'ug_welcome_dismissed';
  const SS_KEY = 'ug_welcome_seen_session';

  const dismissedForever = localStorage.getItem(LS_KEY) === '1';
  const seenThisSession = sessionStorage.getItem(SS_KEY) === '1';

  if (dismissedForever || seenThisSession) return; // don't show

  function openModal() {
    backdrop.classList.add('is-open');
    document.body.classList.add('modal-open');
    backdrop.setAttribute('aria-hidden', 'false');

    // Move focus to the close button for accessibility
    requestAnimationFrame(() => closeBtn?.focus());
    // Mark as seen this session
    sessionStorage.setItem(SS_KEY, '1');
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    backdrop.setAttribute('aria-hidden', 'true');

    // Persist "Don’t show again"
    if (dontShowAgain?.checked) {
      localStorage.setItem(LS_KEY, '1');
    }
  }

  // Backdrop click closes if click is outside the modal panel
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Close button
  closeBtn?.addEventListener('click', closeModal);

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (!backdrop.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();

    // Basic focus trap
    if (e.key === 'Tab') {
      const focusable = Array.from(getFocusable());
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Auto-close when user clicks a CTA inside modal
  modal.querySelectorAll('.welcome-actions a').forEach((a) => {
    a.addEventListener('click', () => closeModal());
  });

  // Open on first load
  document.addEventListener('DOMContentLoaded', openModal);
})();







/* =========================================
   NAVBAR TOGGLE (keep your existing version;
   this version adds aria-expanded for a11y)
   ========================================= */
function toggleMenu() {
  const nav = document.querySelector('.navbar-2');
  const icon = document.querySelector('.hamburger .material-symbols-outlined');
  
  nav.classList.toggle('active');
  if (nav.classList.contains('active')) {
    icon.textContent = 'close';  // change to close icon
  } else {
    icon.textContent = 'menu';   // back to menu icon
  }
}




// for meun bar
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".navbar ul");

    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  });



  
//Contact form logic

 const form = document.getElementById('contact-form');
        const messageBox = document.getElementById('message-box');
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Show a loading message
            messageBox.classList.remove('hidden', 'bg-red-200', 'text-red-800');
            messageBox.classList.add('bg-blue-200', 'text-blue-800');
            messageBox.textContent = 'Sending...';

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                });

                const result = await response.json();

                if (response.ok) {
                    // Success state
                    messageBox.classList.remove('bg-blue-200', 'text-blue-800');
                    messageBox.classList.add('bg-green-200', 'text-green-800');
                    messageBox.textContent = 'Message sent successfully! Thank you.';
                    form.reset(); // Clear the form
                } else {
                    // Error state
                    messageBox.classList.remove('bg-blue-200', 'text-blue-800');
                    messageBox.classList.add('bg-red-200', 'text-red-800');
                    messageBox.textContent = result.message || 'An error occurred. Please try again.';
                }
            } catch (error) {
                // Catch network or other errors
                messageBox.classList.remove('bg-blue-200', 'text-blue-800');
                messageBox.classList.add('bg-red-200', 'text-red-800');
                messageBox.textContent = 'An error occurred. Please check your network and try again.';
            } finally {
                messageBox.classList.remove('hidden');
            }
        });