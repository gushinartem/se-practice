import { useMemo, useRef, useState } from "react";
import { Clock, Search, Sparkles } from "lucide-react";
import { SAMPLE_BOOKINGS, SAMPLE_ROOMS } from "./data";
import type { CheckResult, Room } from "./types";
import { checkAvailability, fmt, parseHHMM } from "./utils/availability";
import { availabilityReason, canBook } from "./booking";
import { TimeInput } from "./components/TimeInput";
import { RoomCard } from "./components/RoomCard";
import { VerdictPanel } from "./components/VerdictPanel";
import { RoomSchedule } from "./components/RoomSchedule";
import {
  ExplainInputError,
  explainAvailability,
  failingAdapter,
  mockAdapter,
} from "./explain";
import type {
  ExplainFailure,
  ExplainInput,
  ExplainResult,
  ExplanationAdapter,
  ReasonCode,
} from "./explain";

const EXPLAIN_TIMEOUT_MS = 3000;

const FAILURE_NOTE: Record<ExplainFailure, string> = {
  timeout: "The explanation service timed out, so the rule-based text is shown instead.",
  adapter_error: "The explanation service failed, so the rule-based text is shown instead.",
  invalid_output: "The generated text did not pass checks, so the rule-based text is shown instead.",
};

interface ExplanationState {
  key: string;
  adapterName: string;
  result: ExplainResult | null;
  error: string | null;
}

function nowHHMM(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function defaultCurrent(): number {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

/** Converts minutes since midnight to "HH:MM". 1440 becomes "24:00". */
function toHHMM(minutes: number): string {
  if (minutes === 1440) return "24:00";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function ExplanationBox({ state }: { state: ExplanationState }) {
  const { result, error, adapterName } = state;

  if (!result) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-dashed border-amber-300 bg-amber-50 p-3 text-xs text-amber-800"
      >
        {error ?? "No explanation available."}
      </div>
    );
  }

  const generated = result.source === "adapter";
  const label = generated
    ? `Generated explanation (${adapterName}), not a booking decision`
    : "Rule-based fallback text (no model output), not a booking decision";

  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-dashed border-violet-300 bg-violet-50/60 p-3"
    >
      <p className="mb-1 text-[11px] font-semibold text-violet-700">{label}</p>
      <p className="text-sm text-slate-700">{result.explanation}</p>
      {!generated && result.failure && (
        <p className="mt-2 text-xs text-slate-500">{FAILURE_NOTE[result.failure]}</p>
      )}
    </div>
  );
}

function App() {
  const [bookings] = useState(SAMPLE_BOOKINGS);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [startStr, setStartStr] = useState("");
  const [endStr, setEndStr] = useState("");
  const [currentTime, setCurrentTime] = useState<number>(defaultCurrent());
  const [currentTimeStr, setCurrentTimeStr] = useState<string>(nowHHMM());
  const [query, setQuery] = useState("");
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState<ExplanationState | null>(null);
  const requestSeq = useRef(0);

  const selectedRoom: Room | null =
    SAMPLE_ROOMS.find((r) => r.id === selectedRoomId) ?? null;

  const start = parseHHMM(startStr);
  const end = parseHHMM(endStr);

  // Status decision. The Available / Unavailable verdict comes only from canBook.
  const decision = useMemo<{ isAvailable: boolean; reasonCode: ReasonCode } | null>(() => {
    if (!selectedRoom || !startStr || !endStr) return null;
    const request = {
      start,
      end,
      now: currentTime,
      blocked: selectedRoom.blocked,
      bookings: bookings
        .filter((b) => b.roomId === selectedRoom.id)
        .map((b) => ({ start: b.start, end: b.end })),
    };
    return {
      isAvailable: canBook(request),
      reasonCode: availabilityReason(request),
    };
  }, [startStr, endStr, start, end, selectedRoom, bookings, currentTime]);

  const result = useMemo<CheckResult | null>(() => {
    if (!startStr || !endStr) return null;

    // checkAvailability supplies the human-readable reasons for VerdictPanel.
    const base = checkAvailability(
      { start, end },
      selectedRoom,
      bookings,
      currentTime
    );

    return {
      verdict: decision?.isAvailable ? "available" : "unavailable",
      reasons: base.reasons,
    };
  }, [startStr, endStr, start, end, selectedRoom, bookings, currentTime, decision]);

  const filteredRooms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_ROOMS;
    return SAMPLE_ROOMS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.building.toLowerCase().includes(q)
    );
  }, [query]);

  const candidate =
    startStr && endStr && !Number.isNaN(start) && !Number.isNaN(end) && start < end
      ? { start, end }
      : null;

  const duration =
    !Number.isNaN(start) && !Number.isNaN(end) && end > start ? end - start : 0;

  const explainable =
    decision !== null && !Number.isNaN(start) && !Number.isNaN(end);

  // Identifies the inputs an explanation was generated for, so stale text is hidden.
  const requestKey =
    explainable && selectedRoom && decision
      ? [selectedRoom.id, startStr, endStr, currentTimeStr, decision.reasonCode].join("|")
      : null;

  const shownExplanation =
    explanation && requestKey && explanation.key === requestKey ? explanation : null;

  const handleCurrentChange = (v: string) => {
    setCurrentTimeStr(v);
    const parsed = parseHHMM(v);
    if (!Number.isNaN(parsed)) setCurrentTime(parsed);
  };

  const handleExplain = async () => {
    if (!selectedRoom || !decision || !requestKey || !explainable) return;

    const id = ++requestSeq.current;
    const key = requestKey;
    const adapter: ExplanationAdapter = simulateFailure ? failingAdapter : mockAdapter;

    setExplaining(true);
    setExplanation(null);

    try {
      const input: ExplainInput = {
        roomLabel: selectedRoom.name,
        start: toHHMM(start),
        end: toHHMM(end),
        isAvailable: decision.isAvailable,
        reasonCode: decision.reasonCode,
      };
      const res = await explainAvailability(input, adapter, EXPLAIN_TIMEOUT_MS);
      if (id === requestSeq.current) {
        setExplanation({ key, adapterName: adapter.name, result: res, error: null });
      }
    } catch (err) {
      if (id === requestSeq.current) {
        setExplanation({
          key,
          adapterName: adapter.name,
          result: null,
          error:
            err instanceof ExplainInputError
              ? "The request could not be built from the current inputs."
              : "Something went wrong while preparing the explanation.",
        });
      }
    } finally {
      if (id === requestSeq.current) setExplaining(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
            <Sparkles size={14} /> Smart Campus
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Room Availability Checker
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Pick a room and a time window to see whether it's free right now.
            Times use a 24-hour campus clock. Bookings are capped at 120 minutes
            and can't overlap existing ones.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: room picker */}
          <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-800">Rooms</h2>
              <label className="relative flex-1 max-w-[220px]">
                <Search
                  size={14}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rooms..."
                  className="w-full rounded-lg border border-slate-200 py-1.5 pl-8 pr-3 text-xs text-slate-700 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-300"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filteredRooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  selected={room.id === selectedRoomId}
                  onSelect={() => setSelectedRoomId(room.id)}
                  bookingCount={bookings.filter((b) => b.roomId === room.id).length}
                />
              ))}
              {filteredRooms.length === 0 && (
                <p className="col-span-full text-xs text-slate-500">
                  No rooms match "{query}".
                </p>
              )}
            </div>
          </section>

          {/* Right: form + verdict */}
          <section className="flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-800">
                  Check a time
                </h2>
                <label className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock size={13} /> Campus now
                  <input
                    type="time"
                    value={currentTimeStr}
                    onChange={(e) => handleCurrentChange(e.target.value)}
                    className="ml-1 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <TimeInput
                  label="Start (HH:MM)"
                  value={startStr}
                  onChange={setStartStr}
                  error={!!startStr && Number.isNaN(start)}
                />
                <TimeInput
                  label="End (HH:MM)"
                  value={endStr}
                  onChange={setEndStr}
                  error={!!endStr && Number.isNaN(end)}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>
                  Current campus time:{" "}
                  <strong className="text-slate-700">{fmt(currentTime)}</strong>
                </span>
                {duration > 0 && (
                  <span>
                    Duration:{" "}
                    <strong className="text-slate-700">{duration} min</strong>
                  </span>
                )}
              </div>

              <div className="mt-4">
                <VerdictPanel
                  result={result}
                  room={selectedRoom}
                  start={start}
                  end={end}
                />
              </div>

              {/* Optional explanation. It never changes the verdict above. */}
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleExplain}
                    disabled={!explainable || explaining}
                    className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {explaining ? "Explaining..." : "Explain availability"}
                  </button>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-500">
                    <input
                      type="checkbox"
                      checked={simulateFailure}
                      onChange={(e) => setSimulateFailure(e.target.checked)}
                      className="rounded border-slate-300"
                    />
                    Simulate API failure
                  </label>
                </div>
                {shownExplanation && <ExplanationBox state={shownExplanation} />}
              </div>
            </div>

            <RoomSchedule
              room={selectedRoom}
              bookings={bookings}
              candidate={candidate}
            />
          </section>
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          Fictional sample data. No bookings are actually created or modified.
        </footer>
      </div>
    </div>
  );
}

export default App;