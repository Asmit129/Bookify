import { useEffect, useState } from "react";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-9999 grid place-items-center bg-gradient-to-b from-white to-[#f5f4f2]">
      <div className="flex flex-col items-center gap-4 animate-fade-in-up">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#e5e0d8] border-t-[#652527]" />
        <p className="text-sm font-semibold text-[#652527]">Loading Bookify...</p>
      </div>
    </div>
  );
}