export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-3000 bg-black/40 backdrop-blur-sm p-4 animate-fade-in-down overflow-y-auto" onMouseDown={onClose}>
      <div
        className="mx-auto my-8 w-full max-w-2xl rounded-2xl bg-white border border-[#e5e0d8] shadow-2xl animate-scale-in"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e5e0d8] px-7 py-5">
          <h4 className="font-fraunces font-bold text-[#652527] text-xl">{title}</h4>
          <button onClick={onClose} className="rounded-lg px-3 py-1 text-sm hover:bg-[#f5f4f2] text-[#652527] hover:text-[#e96442] transition-colors">
            Close
          </button>
        </div>
        <div className="p-7">{children}</div>
      </div>
    </div>
  );
}