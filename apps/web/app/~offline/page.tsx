export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center px-6 text-center">
      <section className="w-full rounded-3xl border border-[var(--border)] bg-white p-8 card-shadow">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-[var(--surface-soft)] text-sm font-bold">
          Offline
        </div>
        <h1 className="text-2xl font-bold">You are offline</h1>
        <p className="mt-3 text-[var(--muted)]">
          Reopen the main screen to use the cached academic rule-based assessment. The app runs locally in React.
        </p>
        <a className="mt-6 inline-flex rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white" href="/">
          Open assessment
        </a>
      </section>
    </main>
  );
}
