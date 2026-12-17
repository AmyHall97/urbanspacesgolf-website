// Page 2 – guide price cards.
// The calendar section (#calendar) is always visible; the card buttons are
// plain anchor links that scroll to it. This script only remembers which
// tier was clicked.

document.querySelectorAll('.js-tier').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('[data-tier]');
    const tier = card ? card.dataset.tier : '';
    try {
      sessionStorage.setItem('selectedTier', tier);
    } catch (e) {
      /* storage unavailable – ignore */
    }
    // TODO: pass selected tier into the GHL calendar embed (hidden field / URL param)
    // once the calendar is set up to accept it.
  });
});
