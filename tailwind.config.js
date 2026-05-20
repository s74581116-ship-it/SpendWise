@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-zinc-950 text-zinc-100 font-sans antialiased;
  }

  html.light body {
    @apply bg-zinc-100 text-zinc-900;
  }
}

@layer components {
  .glass-card {
    @apply rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl;
  }

  html.light .glass-card {
    @apply border-zinc-200/80 bg-white/80;
  }

  .btn-primary {
    @apply rounded-xl bg-emerald-500 px-4 py-2.5 font-medium text-white transition-all hover:bg-emerald-600 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100;
  }

  .btn-ghost {
    @apply rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-medium transition-all hover:bg-white/10 active:scale-[0.98];
  }

  html.light .btn-ghost {
    @apply border-zinc-300 bg-white hover:bg-zinc-50;
  }

  .input-field {
    @apply w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20;
  }

  html.light .input-field {
    @apply border-zinc-300 bg-white text-zinc-900;
  }
}

/* Safe area for mobile notches */
.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom, 0);
}
