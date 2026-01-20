export default function Toast({ message, type = "success", onClose }) {
  if (!message) return null;

  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";

  return (
    <div
      className={`fixed top-6 right-6 z-50 px-4 py-3 rounded-lg text-white shadow-lg ${bgColor} animate-fade-in`}
    >
      <div className="flex justify-between items-center gap-4">
        <span>{message}</span>
        <button onClick={onClose} className="font-bold">
          ×
        </button>
      </div>
    </div>
  );
}
