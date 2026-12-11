export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-orange border-t-transparent animate-spin" />
        <p className="font-mono text-xs text-text-off tracking-widest uppercase">
          Loading precision engine…
        </p>
      </div>
    </div>
  );
}
