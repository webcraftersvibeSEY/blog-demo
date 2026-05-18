"use client";

export default function AdminPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-50">
      <div className="text-center max-w-md px-6">
        <div className="text-5xl mb-4">✏️</div>
        <h1 className="text-2xl font-bold text-zinc-900 mb-3">TinaCMS Admin</h1>
        <p className="text-zinc-500 mb-6">
          The TinaCMS admin panel is available when the dev server is running with{" "}
          <code className="bg-zinc-100 px-1 rounded text-sm">npm run cms</code>.
        </p>
        <p className="text-sm text-zinc-400">
          Once running, visit{" "}
          <a
            href="http://localhost:4001"
            className="text-blue-600 underline"
            target="_blank"
            rel="noreferrer"
          >
            http://localhost:4001
          </a>{" "}
          to open the full admin editor.
        </p>
      </div>
    </div>
  );
}
