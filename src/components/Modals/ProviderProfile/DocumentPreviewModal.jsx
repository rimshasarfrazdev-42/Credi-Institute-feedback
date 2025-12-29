import { X, FileText } from 'lucide-react';
export default function DocumentPreviewModal({ open, onClose, document }) {
  if (!open || !document) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-secondary/80 "></div>
      <div className="relative bg-white w-full max-w-lg md:max-w-xl rounded-2xl shadow-xl p-4 md:p-5 z-50 animate-fadeIn">
        <h2 className="text-lg md:text-xl font-semibold">Document Preview</h2>
        <p className="text-sm text-tertiary mb-3">View the selected document</p>
        <div className="w-full h-56 border border-dashed rounded-xl bg-gray-50 relative flex flex-col items-center justify-center">
          <FileText size={34} className="text-tertiary mb-2" />
          <p className="text-tertiary">Document Preview</p>
          <p className="text-sm text-secondary mt-1">{document.type}.pdf</p>
          <span className="absolute text-3xl md:text-4xl text-gray-400/40 rotate-[-25deg] select-none">
            Accessed via CrediSync
          </span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl text-sm">
          <div>
            <p className="text-tertiary">Issuer</p>
            <p className="font-medium">{document.issuer}</p>
          </div>
          <div>
            <p className="text-tertiary">Expiry Date</p>
            <p className="font-medium">{document.expiry}</p>
          </div>

          <div>
            <p className="text-tertiary">Status</p>
            <span
              className={`px-3 py-1 text-xs rounded-full font-medium inline-block mt-1 ${
                document.status === 'Verified' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#D7AE0B]/10 text-[#D7AE0B]'
              }`}
            >
              {document.status}
            </span>
          </div>
          <div>
            <p className="text-tertiary">Last Verified</p>
            <p className="font-medium">{document.lastVerified}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-lg border border-subtext hover:bg-gray-100 transition"
          >
            Close
          </button>
          <button className="w-full py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition">
            Download
          </button>
        </div>
        <button onClick={onClose} className="absolute top-4 right-4">
          <X size={20} className="text-gray-500" />
        </button>
      </div>
    </div>
  );
}
