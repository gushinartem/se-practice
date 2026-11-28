import { expect, test } from "vitest";
import { ExplainInputError, explainAvailability, mockAdapter } from "./explain";
import type { ExplainInput, ExplanationAdapter } from "./explain";

function countingAdapter() {
  const adapter = {
    name: "counting",
    calls: 0,
    async explain() {
      adapter.calls += 1;
      return { explanation: "Room 101 is free from 12:30 to 12:00." };
    },
  };
  return adapter satisfies ExplanationAdapter & { calls: number };
}

function stub(text: string): ExplanationAdapter {
  return { name: "stub", explain: async () => ({ explanation: text }) };
}

const availableInput: ExplainInput = {
  roomLabel: "Room 101",
  start: "11:00",
  end: "12:00",
  isAvailable: true,
  reasonCode: "available",
};

const overlapInput: ExplainInput = {
  roomLabel: "Room 101",
  start: "10:30",
  end: "11:30",
  isAvailable: false,
  reasonCode: "overlap",
};

test("V1 F3: a reversed window with reason code available is rejected before the adapter is called", async () => {
  const adapter = countingAdapter();
  const reversed: ExplainInput = {
    roomLabel: "Room 101",
    start: "12:30",
    end: "12:00",
    isAvailable: true,
    reasonCode: "available",
  };

  await expect(explainAvailability(reversed, adapter, 1000)).rejects.toBeInstanceOf(
    ExplainInputError
  );
  expect(adapter.calls).toBe(0);
});

test("V1 F3: an equal start and end with reason code overlap is rejected", async () => {
  const zero: ExplainInput = {
    roomLabel: "Room 101",
    start: "12:00",
    end: "12:00",
    isAvailable: false,
    reasonCode: "overlap",
  };

  await expect(explainAvailability(zero, mockAdapter, 1000)).rejects.toBeInstanceOf(
    ExplainInputError
  );
});

test("V1 F3: a reversed window with reason code invalid_time is still explained", async () => {
  const input: ExplainInput = {
    roomLabel: "Room 101",
    start: "12:30",
    end: "12:00",
    isAvailable: false,
    reasonCode: "invalid_time",
  };

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
  expect(res.explanation).toMatch(/not valid/i);
});

test("V1 F3: a window that ends at 24:00 is still accepted", async () => {
  const input: ExplainInput = {
    roomLabel: "Room 101",
    start: "22:00",
    end: "24:00",
    isAvailable: true,
    reasonCode: "available",
  };

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
});

test("V2 F2: 'is booked' for an available verdict falls back", async () => {
  const res = await explainAvailability(
    availableInput,
    stub("Room 101 is booked from 11:00 to 12:00."),
    1000
  );
  expect(res.source).toBe("fallback");
  expect(res.failure).toBe("invalid_output");
});

test("V2 F2: occupied, reserved, taken or in use for an available verdict fall back", async () => {
  const contradictions = [
    "Room 101 is occupied from 11:00 to 12:00.",
    "Room 101 is reserved from 11:00 to 12:00.",
    "Room 101 is taken from 11:00 to 12:00.",
    "Room 101 is in use from 11:00 to 12:00.",
  ];

  for (const text of contradictions) {
    const res = await explainAvailability(availableInput, stub(text), 1000);
    expect(res.source, text).toBe("fallback");
  }
});

test("V2 F2: open, vacant or bookable for an unavailable verdict fall back", async () => {
  const contradictions = [
    "Room 101 is open from 10:30 to 11:30.",
    "Room 101 is vacant from 10:30 to 11:30.",
    "Room 101 is bookable from 10:30 to 11:30.",
  ];

  for (const text of contradictions) {
    const res = await explainAvailability(overlapInput, stub(text), 1000);
    expect(res.source, text).toBe("fallback");
  }
});

test("V2 F2: a correct answer that says 'can be booked' for an available verdict is still accepted", async () => {
  const res = await explainAvailability(
    availableInput,
    stub("Room 101 is free from 11:00 to 12:00, so it can be booked."),
    1000
  );
  expect(res.source).toBe("adapter");
});

test("V2 F2: correct answers that say 'not open' or 'not bookable' for an unavailable verdict are still accepted", async () => {
  const correct = [
    "Room 101 is not open from 10:30 to 11:30 because it overlaps a booking.",
    "Room 101 is not bookable from 10:30 to 11:30 because it overlaps a booking.",
  ];

  for (const text of correct) {
    const res = await explainAvailability(overlapInput, stub(text), 1000);
    expect(res.source, text).toBe("adapter");
  }
});