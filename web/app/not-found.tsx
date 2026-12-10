import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden bg-[#160819] bg-gradient-to-br from-[#130616] via-[#220D27] to-[#331638] text-white pt-36 pb-24 min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
      <div className="absolute inset-0 industrial-grid-dark pointer-events-none" />
      <div className="relative z-10 space-y-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg font-mono text-xs font-bold uppercase tracking-widest bg-white/10 border border-white/20 text-[#E9D5FF]">
          ERR // 404
        </span>
        <h1 className="font-display text-6xl font-extrabold text-white">404</h1>
        <h2 className="font-display text-2xl font-bold text-[#EADDF0]">Page Not Found</h2>
        <p className="text-[#C7B3CC] max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link href="/">
            <Button variant="primary">Return Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
