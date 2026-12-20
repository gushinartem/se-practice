const test = require('node:test');
const assert = require('node:assert/strict');
const { bookings, checkAvailability } = require('./availability.js');

const base = { roomBlocked: false, now: '09:00' };

test('T1: a free interval is available', () => {
  assert.equal(checkAvailability({ ...base, start: '11:30', durationMinutes: 60 }).reasonCode, 'available');
});
test('T2: an overlapping interval is unavailable', () => {
  assert.equal(checkAvailability({ ...base, start: '10:30', durationMinutes: 60 }).reasonCode, 'overlap');
});
test('T3: a blocked room is unavailable', () => {
  assert.equal(checkAvailability({ ...base, start: '11:30', durationMinutes: 60, roomBlocked: true }).reasonCode, 'room_blocked');
});
test('T4: zero duration is invalid', () => {
  assert.equal(checkAvailability({ ...base, start: '11:30', durationMinutes: 0 }).reasonCode, 'invalid_time');
});
test('T5: a duration over 120 minutes is too long', () => {
  assert.equal(checkAvailability({ ...base, start: '11:30', durationMinutes: 121 }).reasonCode, 'too_long');
});
test('T6: a past start is rejected', () => {
  assert.equal(checkAvailability({ ...base, start: '08:00', durationMinutes: 30 }).reasonCode, 'past_time');
});
test('T7: an interval touching B2 does not overlap', () => {
  const result = checkAvailability({ ...base, start: '13:00', durationMinutes: 60 });
  assert.equal(result.isAvailable, true);
  assert.equal(result.reasonCode, 'available');
});
test('T8: checks do not mutate the fixed bookings', () => {
  const before = JSON.stringify(bookings);
  const requests = [
    { start: '11:30', durationMinutes: 60 }, { start: '10:30', durationMinutes: 60 },
    { start: '11:30', durationMinutes: 60, roomBlocked: true }, { start: '11:30', durationMinutes: 0 },
    { start: '11:30', durationMinutes: 121 }, { start: '08:00', durationMinutes: 30 },
    { start: '13:00', durationMinutes: 60 }
  ];
  for (const request of requests) checkAvailability({ ...base, ...request });
  assert.equal(JSON.stringify(bookings), before);
  assert.deepEqual(bookings, [{ id: 'B1', start: 600, end: 660 }, { id: 'B2', start: 840, end: 900 }]);
});

test('test_R1_null_request_returns_invalid_time', () => {
  assert.equal(checkAvailability(null).reasonCode, 'invalid_time');
});

test('test_R2_boolean_duration_is_invalid', () => {
  assert.equal(checkAvailability({ ...base, start: '11:30', durationMinutes: true }).reasonCode, 'invalid_time');
});
