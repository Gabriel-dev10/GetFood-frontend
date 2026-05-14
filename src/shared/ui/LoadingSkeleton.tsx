export default function LoadingSkeleton() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-7 h-7 rounded-full border-2 border-t-transparent border-[#4E2010] animate-spin" />
      <div className="w-14 h-3 bg-zinc-700 rounded animate-pulse" />
    </div>
  );
}
