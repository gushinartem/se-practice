(() => {
  const form = document.querySelector('#availability-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = window.SmartCampusAvailability.checkAvailability({
      start: document.querySelector('#start').value,
      durationMinutes: document.querySelector('#duration').value,
      roomBlocked: document.querySelector('#blocked').checked,
      now: document.querySelector('#now').value
    });
    document.querySelector('#isAvailable').textContent = String(result.isAvailable);
    document.querySelector('#reasonCode').textContent = result.reasonCode;
    document.querySelector('#message').textContent = result.message;
  });
})();
