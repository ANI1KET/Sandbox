"use client";

import { useTheme } from "next-themes";

export default function TestThemePage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
      <h1 className="text-4xl font-bold">Theme Test Page</h1>

      <div className="card max-w-sm text-center">
        <p className="mb-4">
          The current theme is:
          <span className="font-mono font-bold text-primary">{theme}</span>
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setTheme("light")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Light Mode
          </button>

          <button
            onClick={() => setTheme("dark")}
            className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition-colors"
          >
            Dark Mode
          </button>

          <button
            onClick={() => setTheme("system")}
            className="px-4 py-2 border border-primary rounded hover:opacity-80 transition-colors"
          >
            System
          </button>
        </div>
      </div>

      <div className="mt-8 p-6 border-2 border-dashed border-primary rounded-lg">
        <p>
          This box uses the <code>--primary</code> CSS variable for its border!
        </p>
      </div>
    </div>
  );
}
