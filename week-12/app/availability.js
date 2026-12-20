(() => {
  const validation = typeof module !== 'undefined' && module.exports
    ? require('./validation.js')
    : window.SmartCampusValidation;
  const bookings = Object.freeze([
    Object.freeze({ id: 'B1', start: 600, end: 660 }),
    Object.freeze({ id: 'B2', start: 840, end: 900 })
  ]);

  function formatTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return String(hours).padStart(2, '0') + ':' + String(remainder).padStart(2, '0');
  }

  function checkAvailability(input) {
    const validated = validation.validateRequest(input);
    if (validated.reasonCode) return Object.assign({ isAvailable: false }, validated);
    if (input.roomBlocked === true || input.roomBlocked === 'yes') {
      return { isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' };
    }
    const overlapping = bookings.find(booking =>
      validated.startMinutes < booking.end && validated.endMinutes > booking.start
    );
    if (overlapping) {
      return {
        isAvailable: false,
        reasonCode: 'overlap',
        message: 'Room A-101 is unavailable: overlaps booking ' +
          formatTime(overlapping.start) + '–' + formatTime(overlapping.end) + '.'
      };
    }
    return {
      isAvailable: true,
      reasonCode: 'available',
      message: 'Room A-101 is available ' + formatTime(validated.startMinutes) +
        '–' + formatTime(validated.endMinutes) + '.'
    };
  }

  const api = { bookings: bookings, checkAvailability: checkAvailability, formatTime: formatTime };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.SmartCampusAvailability = api;
})();
