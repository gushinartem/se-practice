import { expect, test } from "vitest";
import { availabilityReason, canBook } from "./booking";
import type { BookingRequest } from "./booking";
import {
  ExplainInputError,
  explainAvailability,
  failingAdapter,
  fallback,
  mockAdapter,
} from "./explain";
import type { ExplainInput, ExplanationAdapter, ReasonCode } from "./explain";

// The scenario of the practice deck: now is 09:00, one booking 10:00-11:00.
const NOW = 540;
const BOOKING = { start: 600, end: 660 };

function request(
  start: number,
  end: number,
  overrides: Partial<BookingRequest> = {}
): BookingRequest {
  return { start, end, now: NOW, blocked: false, bookings: [BOOKING], ...overrides };
}

function hhmm(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// Builds the explanation input from the deterministic code, as the page does.
function inputFor(
  roomLabel: string,
  start: number,
  end: number,
  overrides: Partial<BookingRequest> = {}
): ExplainInput {
  const r = request(start, end, overrides);
  return {
    roomLabel,
    start: hhmm(start),
    end: hhmm(end),
    isAvailable: canBook(r),
    reasonCode: availabilityReason(r),
  };
}

// An adapter that counts its calls, to prove it is not reached on invalid input.
function countingAdapter() {
  const adapter = {
    name: "counting",
    calls: 0,
    async explain() {
      adapter.calls += 1;
      return { explanation: "Room 101 is free from 11:00 to 12:00." };
    },
  };
  return adapter;
}

test("E1 F2: an available request is explained as available", async () => {
  const input = inputFor("Room 101", 660, 720);
  expect(input.reasonCode).toBe("available");
  expect(input.isAvailable).toBe(true);

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
  expect(res.explanation).toMatch(/free|available/i);
  expect(res.explanation).not.toMatch(/cannot|blocked|overlap/i);
});

test("E2 F2: an overlapping request is explained as unavailable and mentions the overlap", async () => {
  const input = inputFor("Room 101", 630, 690);
  expect(input.reasonCode).toBe("overlap");
  expect(input.isAvailable).toBe(false);

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
  expect(res.explanation).toMatch(/overlap/i);
  expect(res.explanation).not.toMatch(/\bis free\b|\bis available\b/i);
});

test("E3 F2: a blocked room gives room_blocked and an explanation that says blocked", async () => {
  const input = inputFor("Room 101", 660, 720, { blocked: true });
  expect(input.reasonCode).toBe("room_blocked");
  expect(input.isAvailable).toBe(false);

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
  expect(res.explanation).toMatch(/blocked/i);
});

test("E4 F2: an invalid time (12:30-12:00) gives invalid_time", async () => {
  const input = inputFor("Room 101", 750, 720);
  expect(input.reasonCode).toBe("invalid_time");
  expect(input.isAvailable).toBe(false);

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
  expect(res.explanation).toMatch(/not valid/i);
});

test("E5 F2: a past time (08:00-08:30 at 09:00) gives past_time", async () => {
  const input = inputFor("Room 101", 480, 510);
  expect(input.reasonCode).toBe("past_time");
  expect(input.isAvailable).toBe(false);

  const res = await explainAvailability(input, mockAdapter, 1000);
  expect(res.source).toBe("adapter");
  expect(res.explanation).toMatch(/already passed/i);
});

test("E6 F3: an empty room label is rejected before the adapter is called", async () => {
  const adapter = countingAdapter();
  const input = inputFor("   ", 660, 720);

  await expect(explainAvailability(input, adapter, 1000)).rejects.toBeInstanceOf(
    ExplainInputError
  );
  expect(adapter.calls).toBe(0);
});

test("E7 F3: a 500-character room label is rejected before the adapter is called", async () => {
  const adapter = countingAdapter();
  const input = inputFor("x".repeat(500), 660, 720);

  await expect(explainAvailability(input, adapter, 1000)).rejects.toBeInstanceOf(
    ExplainInputError
  );
  expect(adapter.calls).toBe(0);
});

test("E8 F4: an adapter that never answers times out into the fallback", async () => {
  const neverAnswers: ExplanationAdapter = {
    name: "never",
    explain: () => new Promise(() => {}),
  };
  const input = inputFor("Room 101", 660, 720);

  const t0 = Date.now();
  const res = await explainAvailability(input, neverAnswers, 50);
  const elapsed = Date.now() - t0;

  expect(res.source).toBe("fallback");
  expect(res.failure).toBe("timeout");
  expect(res.explanation).toBe(fallback(input));
  expect(elapsed).toBeLessThan(1000);
});

test("E9 F4: an adapter that throws gives the fallback", async () => {
  const throwing: ExplanationAdapter = {
    name: "throwing",
    explain: async () => {
      throw new Error("simulated API failure");
    },
  };
  const input = inputFor("Room 101", 660, 720);

  const res = await explainAvailability(input, throwing, 1000);
  expect(res.source).toBe("fallback");
  expect(res.failure).toBe("adapter_error");
  expect(res.explanation).toBe(fallback(input));

  // The adapter behind the page's "Simulate API failure" checkbox does the same.
  const viaPage = await explainAvailability(input, failingAdapter, 1000);
  expect(viaPage.source).toBe("fallback");
  expect(viaPage.failure).toBe("adapter_error");
});

test("UI F2: an answer that contradicts the decision is replaced by the fallback and the decision is unchanged", async () => {
  const contradicting: ExplanationAdapter = {
    name: "contradicting",
    explain: async () => ({
      explanation: "Room 101 is free from 10:30 to 11:30. You can book it.",
    }),
  };
  const input = inputFor("Room 101", 630, 690);
  expect(input.isAvailable).toBe(false);
  const before = { ...input };

  const res = await explainAvailability(input, contradicting, 1000);

  expect(res.source).toBe("fallback");
  expect(res.failure).toBe("invalid_output");
  expect(res.explanation).toBe(fallback(input));
  // The explanation step returns text only. It cannot change the decision.
  expect(res).not.toHaveProperty("isAvailable");
  expect(input).toEqual(before);
  expect(input.isAvailable).toBe(false);
});

test("F2: an answer that names a time that is not in the request is replaced by the fallback", async () => {
  const inventsATime: ExplanationAdapter = {
    name: "invents-a-time",
    explain: async () => ({
      explanation: "Room 101 is free from 11:00 to 12:00, but it closes at 18:45.",
    }),
  };
  const input = inputFor("Room 101", 660, 720);

  const res = await explainAvailability(input, inventsATime, 1000);
  expect(res.source).toBe("fallback");
  expect(res.failure).toBe("invalid_output");
  expect(res.explanation).toBe(fallback(input));
});

test("F2: the mock explanation passes the output check for all six reason codes", async () => {
  const codes: ReasonCode[] = [
    "invalid_time",
    "past_time",
    "too_long",
    "room_blocked",
    "overlap",
    "available",
  ];

  for (const reasonCode of codes) {
    const input: ExplainInput = {
      roomLabel: "Room 101",
      start: "11:00",
      end: "12:00",
      isAvailable: reasonCode === "available",
      reasonCode,
    };
    const res = await explainAvailability(input, mockAdapter, 1000);
    expect(res.source, reasonCode).toBe("adapter");
  }
});