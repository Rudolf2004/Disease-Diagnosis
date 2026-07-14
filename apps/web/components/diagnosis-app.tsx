"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Check,
  Download,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  WifiOff,
  X,
} from "lucide-react";
import {
  DiagnosisResponse,
  emptyAnswers,
  localDiagnosis,
  SymptomAnswers,
  symptomLabels,
  symptoms,
} from "@/lib/diagnosis";

type Screen = "welcome" | "questions" | "loading" | "result";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function DiagnosisApp() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<SymptomAnswers>(emptyAnswers());
  const [result, setResult] = useState<DiagnosisResponse | null>(null);
  const [online, setOnline] = useState(true);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    setOnline(navigator.onLine);
    const update = () => setOnline(navigator.onLine);
    const savePrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    window.addEventListener("beforeinstallprompt", savePrompt);

    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      window.removeEventListener("beforeinstallprompt", savePrompt);
    };
  }, []);

  const progress = useMemo(() => ((index + 1) / symptoms.length) * 100, [index]);
  const currentSymptom = symptoms[index];

  async function answer(value: boolean) {
    const nextAnswers = { ...answers, [currentSymptom]: value };
    setAnswers(nextAnswers);

    if (index < symptoms.length - 1) {
      setIndex((current) => current + 1);
      return;
    }

    setScreen("loading");
    window.setTimeout(() => {
      setResult(localDiagnosis(nextAnswers));
      setScreen("result");
    }, 350);
  }

  function restart() {
    setAnswers(emptyAnswers());
    setIndex(0);
    setResult(null);
    setScreen("welcome");
  }

  async function install() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  return (
    <main className="safe-bottom mx-auto min-h-screen max-w-xl px-4 py-5 sm:px-6">
      <header className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--primary)] text-white shadow-lg">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-lg font-extrabold leading-none">TropiCare AI</p>
            <p className="mt-1 text-xs text-[var(--muted)]">Academic diagnosis assistant</p>
          </div>
        </div>
        <div
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
            online ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
          }`}
        >
          {online ? <Check size={14} /> : <WifiOff size={14} />}
          {online ? "Online" : "Offline"}
        </div>
      </header>

      {screen === "welcome" && (
        <section className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white card-shadow">
          <div className="bg-[var(--primary)] px-6 py-8 text-white">
            <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-white/15">
              <Stethoscope size={34} />
            </div>
            <h1 className="text-3xl font-black tracking-tight">Check symptom patterns in minutes.</h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/85">
              Answer 16 simple yes-or-no questions. The React app compares your answers with local symptom rules on your device.
            </p>
          </div>

          <div className="space-y-4 p-6">
            <div className="grid grid-cols-2 gap-3">
              <Feature icon={<ShieldCheck size={20} />} title="No Python API" text="Runs in React" />
              <Feature icon={<Download size={20} />} title="Installable PWA" text="Mobile-ready" />
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-5 text-amber-900">
              <strong>Important:</strong> This is an educational prototype, not a medical device. Do not use it to replace a clinician or laboratory test.
            </div>

            <button
              onClick={() => setScreen("questions")}
              className="w-full rounded-2xl bg-[var(--primary)] px-5 py-4 text-base font-bold text-white transition active:scale-[0.99]"
            >
              Start symptom check
            </button>

            {installPrompt && (
              <button
                onClick={install}
                className="w-full rounded-2xl border border-[var(--border)] px-5 py-3 font-semibold text-[var(--primary)]"
              >
                Install on this device
              </button>
            )}
          </div>
        </section>
      )}

      {screen === "questions" && (
        <section className="rounded-[2rem] border border-[var(--border)] bg-white p-6 card-shadow">
          <div className="mb-7 flex items-center justify-between">
            <button
              aria-label="Previous question"
              onClick={() => (index === 0 ? setScreen("welcome") : setIndex((current) => current - 1))}
              className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)]"
            >
              <ArrowLeft size={20} />
            </button>
            <span className="text-sm font-semibold text-[var(--muted)]">
              Question {index + 1} of {symptoms.length}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-soft)]">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex min-h-[330px] flex-col justify-center py-10 text-center">
            <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl bg-[var(--surface-soft)] text-[var(--primary)]">
              <Stethoscope size={36} />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--primary)]">Symptom check</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">
              Do you have {symptomLabels[currentSymptom].toLowerCase()}?
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)]">Choose the answer that best describes how you feel now.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => answer(false)}
              className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[var(--border)] px-4 py-4 font-bold"
            >
              <X size={20} /> No
            </button>
            <button
              onClick={() => answer(true)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] px-4 py-4 font-bold text-white"
            >
              <Check size={20} /> Yes
            </button>
          </div>
        </section>
      )}

      {screen === "loading" && (
        <section className="flex min-h-[560px] flex-col items-center justify-center rounded-[2rem] border border-[var(--border)] bg-white p-8 text-center card-shadow">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-[var(--surface-soft)] border-t-[var(--primary)]" />
          <h2 className="mt-6 text-2xl font-black">Checking symptom patterns</h2>
          <p className="mt-2 text-[var(--muted)]">Running the local React rule engine...</p>
        </section>
      )}

      {screen === "result" && result && (
        <section className="space-y-4">
          <div className="rounded-[2rem] bg-[var(--primary)] p-6 text-white card-shadow">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">Assessment result</p>
            <h2 className="mt-2 text-3xl font-black">{result.result.display_name}</h2>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/15 px-3 py-1.5">Local React rules</span>
              <span className="rounded-full bg-white/15 px-3 py-1.5">
                Match {Math.round(result.result.confidence * 100)}%
              </span>
            </div>
            <p className="mt-5 text-sm leading-6 text-white/90">{result.result.advice}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {result.matches.slice(0, 4).map((match) => (
              <MatchCard key={match.disease} result={match} />
            ))}
          </div>

          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-5 text-red-900">
            {result.warning}
          </div>

          <button
            onClick={restart}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--foreground)] px-5 py-4 font-bold text-white"
          >
            <RotateCcw size={18} /> Start a new check
          </button>
        </section>
      )}

      <footer className="px-2 pt-6 text-center text-xs leading-5 text-[var(--muted)]">
        Built for an Artificial Intelligence practical assignment. Seek urgent medical help for severe symptoms, breathing difficulty, confusion, fainting, or dehydration.
      </footer>
    </main>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl bg-[var(--surface-soft)] p-4">
      <div className="text-[var(--primary)]">{icon}</div>
      <p className="mt-3 text-sm font-bold">{title}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">{text}</p>
    </div>
  );
}

function MatchCard({ result }: { result: DiagnosisResponse["result"] }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
        <Sparkles size={14} />
        Rule match
      </div>
      <p className="mt-2 text-xl font-black">{result.display_name}</p>
      <p className="mt-2 text-xs text-[var(--muted)]">
        {result.matchedSymptoms} of {result.requiredSymptoms} key symptoms matched
      </p>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs font-semibold">
          <span>Match strength</span>
          <span>{Math.round(result.confidence * 100)}%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--surface-soft)]">
          <div
            className="h-full rounded-full bg-[var(--primary)]"
            style={{ width: `${Math.max(4, result.confidence * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
