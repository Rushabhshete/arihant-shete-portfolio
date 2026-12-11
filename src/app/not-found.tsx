import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="font-mono text-9xl font-bold text-orange">404</div>
      <h1 className="font-heading text-4xl font-bold text-text-off mt-4">Blueprint not found</h1>
      <p className="font-body text-text-muted mt-2 max-w-md">
        The page you are looking for has been machined to spec but does not exist in this plant.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-orange text-background font-body font-semibold rounded-lg hover:bg-orange/90 transition-colors focus-ring"
      >
        Return to shop floor <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}