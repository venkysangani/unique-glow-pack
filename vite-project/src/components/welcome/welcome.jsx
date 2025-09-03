import React, { useState, useEffect } from 'react';
import './welcome.css';

const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const LS_KEY = 'ug_welcome_dismissed';
  const SS_KEY = 'ug_welcome_seen_session';

  useEffect(() => {
    const dismissedForever = localStorage.getItem(LS_KEY) === '1';
    const seenThisSession = sessionStorage.getItem(SS_KEY) === '1';

    if (!dismissedForever && !seenThisSession) {
      setIsOpen(true);
      sessionStorage.setItem(SS_KEY, '1');
    }
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    document.body.classList.remove('modal-open');

    if (dontShowAgain) {
      localStorage.setItem(LS_KEY, '1');
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.classList.remove('modal-open');
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="welcome-backdrop"
      className={`welcome-backdrop ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
      onClick={handleBackdropClick}
    >
      <div
        className="welcome-modal"
        role="dialog"
        aria-labelledby="welcome-title"
        aria-modal="true"
      >
        <button
          className="welcome-close"
          aria-label="Close welcome"
          title="Close"
          onClick={closeModal}
        >
          &times;
        </button>

        <div className="welcome-brand">
          
        </div>

        <h2 id="welcome-title" className="welcome-heading">
          Welcome to UNIQUE GLOW PACK SYSTEM
        </h2>

        <p className="welcome-subtext">
          Premium Bopp tapes for packaging, safety, crafts & industrial applications.
        </p>

        <div className="welcome-actions">
          <a href="#products" className="btn btn-primary" onClick={closeModal}>
            Explore Products
          </a>
          <a href="#contact" className="btn btn-outline" onClick={closeModal}>
            Contact Us
          </a>
        </div>

        <label className="welcome-optout">
          <input
            type="checkbox"
            id="dont-show-again"
            checked={dontShowAgain}
            onChange={(e) => setDontShowAgain(e.target.checked)}
          />
          Don't show again
        </label>
      </div>
    </div>
  );
};

export default WelcomeModal;