(() => {
  function parseTime(value) {
    if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
    const parts = value.split(':').map(Number);
    return parts[0] * 60 + parts[1];
  }

  function validateRequest(input) {
    if (!input || typeof input !== 'object') {
      return { reasonCode: 'invalid_time', message: 'Enter a valid time and a duration of at least 1 minute.' };
    }
    const startMinutes = parseTime(input.start);
    const nowMinutes = parseTime(input.now);
    const durationInput = input.durationMinutes;
    const durationTypeIsValid = typeof durationInput === 'number' ||
      (typeof durationInput === 'string' && durationInput.trim() !== '');
    const duration = Number(durationInput);
    if (startMinutes === null || nowMinutes === null || !durationTypeIsValid || !Number.isInteger(duration) || duration <= 0) {
      return { reasonCode: 'invalid_time', message: 'Enter a valid time and a duration of at least 1 minute.' };
    }
    if (startMinutes + duration > 24 * 60) {
      return { reasonCode: 'invalid_time', message: 'The booking must end by 24:00.' };
    }
    if (startMinutes <= nowMinutes) {
      return { reasonCode: 'past_time', message: 'Choose a start time later than now.' };
    }
    if (duration > 120) {
      return { reasonCode: 'too_long', message: 'A booking can last at most 120 minutes.' };
    }
    return { startMinutes: startMinutes, endMinutes: startMinutes + duration };
  }

  const api = { parseTime: parseTime, validateRequest: validateRequest };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.SmartCampusValidation = api;
})();
