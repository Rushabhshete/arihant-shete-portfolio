export const metadata = {
  title: "Responsive Test | Arihant Shete Portfolio",
};

export default function TestResponsive() {
  const breakpoints = [320, 375, 414, 768, 1024, 1280, 1536, 1920, 2560];

  return (
    <div className="min-h-screen bg-background p-4 font-body text-text-off">
      <h1 className="font-heading text-3xl font-bold mb-8">Responsive Breakpoint Test</h1>
      <p className="text-text-muted mb-6">
        Resize this window or view at device widths: {breakpoints.join(", ")} px. Portrait and landscape.
      </p>

      <div className="grid gap-4">
        {breakpoints.map((bp) => (
          <div
            key={bp}
            className="aspect-video rounded-xl border border-border/50 bg-surface/50 p-4 flex flex-col items-center justify-center overflow-hidden"
            style={{ width: `${Math.min(bp, 600)}px`, maxWidth: "100%" }}
          >
            <div className="font-mono text-xs text-orange font-bold mb-1">{bp} px</div>
            <div className="w-full h-px bg-steel/30 my-2" />
            <div className="text-text-muted text-[10px] text-center leading-tight">
              Layout reflows: split &rarr; stacked below 768px. Pinned scenes fade-in on mobile.
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-xl border border-border/50 bg-surface/50">
        <h2 className="font-heading text-xl font-bold mb-4">Test checklist</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-text-muted">
          <li>Text uses clamp() &mdash; no overflow or truncation at any width</li>
          <li>Images use next/image with sizes, aspect-ratio, object-fit</li>
          <li>Split-screen scenes stack on mobile (&lt; 768px)</li>
          <li>Pinned scroll scenes become fade-in stacks below 768px</li>
          <li>Touch targets &ge; 44px</li>
          <li>Visible focus rings (orange)</li>
          <li>Skip link present and keyboard navigable</li>
          <li>prefers-reduced-motion disables pinning/parallax</li>
        </ul>
      </div>
    </div>
  );
}