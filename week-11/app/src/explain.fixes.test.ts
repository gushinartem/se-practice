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