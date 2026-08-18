export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute left-1/2 top-[-12%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="absolute bottom-[-14%] right-[-10%] h-[460px] w-[460px] rounded-full bg-accent-blue/10 blur-[150px]" />
    </div>
  );
}
