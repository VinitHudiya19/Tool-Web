"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { BookOpen, Mic } from "lucide-react";

import { CopyButton, ErrorBanner, StatCard, TextInput, ToolShell } from "@/components/text/ui";
import { analyseText, formatDuration, SPEAKING_WPM } from "@/lib/text/stats";

export default function WordCounterTool() {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [goal, setGoal] = useState("");
  const [minutes, setMinutes] = useState("5");
  const [pauses, setPauses] = useState("0");
  const [pace, setPace] = useState(String(SPEAKING_WPM));

  // Keeps typing responsive on a long document: the textarea updates
  // immediately while the counts catch up a frame later.
  const deferredText = useDeferredValue(text);
  const stats = useMemo(() => analyseText(deferredText), [deferredText]);
  const goalWords = Number(goal);
  const validGoal = Number.isSafeInteger(goalWords) && goalWords > 0;
  const wordsPerMinute = Number(pace);
  const validPace = Number.isSafeInteger(wordsPerMinute) && wordsPerMinute > 0 && wordsPerMinute <= 1000;
  const pauseSeconds = Number(pauses);
  const slotSeconds = Math.round(Number(minutes) * 60);
  const validSlot = validPace && slotSeconds > 0 && slotSeconds <= 86400 &&
    Number.isInteger(pauseSeconds) && pauseSeconds >= 0 && pauseSeconds < slotSeconds;
  const budget = Math.floor((slotSeconds - pauseSeconds) * wordsPerMinute / 60);
  const speakingTime = validPace ? formatDuration(Math.round(60 * stats.words / wordsPerMinute)) : "—";

  const summary = [
    `Words: ${stats.words.toLocaleString()}`,
    `Characters: ${stats.characters.toLocaleString()}`,
    `Sentences: ${stats.sentences.toLocaleString()}`,
    `Paragraphs: ${stats.paragraphs.toLocaleString()}`,
    `Reading time: ${formatDuration(stats.readingSeconds)}`,
    ...(validPace ? [`Speaking time at ${wordsPerMinute} wpm: ${speakingTime}`] : []),
  ].join("\n");

  const busiest = stats.topWords[0]?.count ?? 1;

  return (
    <ToolShell>
      <ErrorBanner message={error} onDismiss={() => setError("")} />

      <TextInput
        value={text}
        onChange={setText}
        onError={setError}
        label="Your text"
        placeholder="Type or paste your text here. Counting starts immediately."
        rows={8}
      />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Words" value={stats.words} emphasis />
        <StatCard label="Characters" value={stats.characters} hint="Including spaces" />
        <StatCard label="No spaces" value={stats.charactersNoSpaces} />
        <StatCard label="Sentences" value={stats.sentences} />
        <StatCard label="Paragraphs" value={stats.paragraphs} />
        <StatCard label="Lines" value={stats.lines} />
      </dl>

      <div className="rounded-custom-md border border-border-custom p-4">
        <label htmlFor="word-goal" className="text-sm font-semibold">Word-count goal (optional)</label>
        <input id="word-goal" type="number" min="1" step="1" value={goal} onChange={(event) => setGoal(event.target.value)}
          placeholder="e.g. 650" className="ml-2 w-28 rounded border border-border-custom px-2 py-1" />
        {validGoal && <div className="mt-2">
          <progress aria-label="Writing progress" value={Math.min(stats.words, goalWords)} max={goalWords} className="w-full accent-primary" />
          <p className="text-sm text-text-2">{stats.words.toLocaleString()} of {goalWords.toLocaleString()} words · {stats.words >= goalWords ? "Goal reached" : `${(goalWords - stats.words).toLocaleString()} to go`}</p>
        </div>}
        {goal && !validGoal && <p className="text-sm text-text-2">Enter a positive whole number.</p>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-custom-md border border-border-custom p-4">
          <BookOpen size={20} className="shrink-0 text-text-2" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-2">
              Reading time
            </p>
            <p className="text-lg font-bold tabular-nums text-text-custom">
              {formatDuration(stats.readingSeconds)}
            </p>
            <p className="text-[11px] text-text-2">Silent reading, 238 words a minute</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-custom-md border border-border-custom p-4">
          <Mic size={20} className="shrink-0 text-text-2" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-2">
              Speaking time
            </p>
            <p className="text-lg font-bold tabular-nums text-text-custom">
              {speakingTime}
            </p>
            <label className="text-xs text-text-2">
              Words per minute
              <input type="number" min="1" max="1000" step="1" value={pace} aria-invalid={!validPace}
                onChange={(event) => setPace(event.target.value)} className="ml-2 w-20 rounded border border-border-custom px-2 py-1" />
            </label>
            {!validPace && <p className="text-xs text-text-2">Enter a whole number from 1 to 1,000.</p>}
          </div>
        </div>
      </div>

      <section className="rounded-xl border border-border-custom bg-surface p-4">
        <h2 className="font-bold">How many words fit in my speech?</h2>
        <div className="my-3 grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Time limit in minutes
            <input type="number" min="0.1" max="1440" step="any" value={minutes} onChange={(event) => setMinutes(event.target.value)}
              className="mt-1 block h-11 w-full rounded-lg border border-border-custom bg-white px-3" />
          </label>
          <label className="text-sm">Seconds reserved for pauses
            <input type="number" min="0" step="1" value={pauses} onChange={(event) => setPauses(event.target.value)}
              className="mt-1 block h-11 w-full rounded-lg border border-border-custom bg-white px-3" />
          </label>
        </div>
        {validSlot ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm"><strong>{budget.toLocaleString()} words</strong> at {wordsPerMinute} words per minute.
              {stats.words > budget && ` Cut about ${(stats.words - budget).toLocaleString()} words to fit.`}
            </p>
            {budget > 0 && <button type="button" onClick={() => setGoal(String(budget))} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">
              {goalWords === budget ? "Goal set" : "Use as word goal"}
            </button>}
          </div>
        ) : <p className="text-sm">Enter a valid pace and a time up to 24 hours. Reserve fewer seconds than the total time.</p>}
      </section>

      {/* Readability signals, shown only once there is enough text to judge */}
      {stats.sentences > 1 && (
        <div className="grid gap-3 sm:grid-cols-2">
          <StatCard
            label="Average sentence"
            value={`${stats.averageWordsPerSentence} words`}
            hint={
              stats.averageWordsPerSentence > 25
                ? "Long. Readers lose the thread past about 25 words."
                : stats.averageWordsPerSentence < 8
                  ? "Short and punchy."
                  : "Comfortable for most readers."
            }
          />
          <StatCard
            label="Longest sentence"
            value={`${stats.longestSentenceWords} words`}
            hint={
              stats.longestSentenceWords > 40
                ? "One sentence this long can undo an otherwise readable page."
                : "Nothing runaway."
            }
          />
        </div>
      )}

      {stats.topWords.length > 0 && (
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-2">
            Words you lean on
          </h2>
          <ul className="space-y-1.5">
            {stats.topWords.map((entry) => (
              <li key={entry.word} className="flex items-center gap-3">
                <span className="w-32 shrink-0 truncate text-sm text-text-custom">
                  {entry.word}
                </span>
                {/* Bar length is relative to the most frequent word */}
                <span className="h-2 flex-grow overflow-hidden rounded-full bg-surface">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${(entry.count / busiest) * 100}%`,
                      background: "var(--cat-accent)",
                    }}
                  />
                </span>
                <span className="w-8 shrink-0 text-right text-xs tabular-nums text-text-2">
                  {entry.count}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-text-2">
            Common words such as “the” and “and” are filtered out.
          </p>
        </section>
      )}

      {stats.words > 0 && (
        <div className="border-t border-border-custom pt-4">
          <CopyButton text={summary} label="Copy summary" />
        </div>
      )}
    </ToolShell>
  );
}
