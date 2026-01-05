import { X, FileText } from 'lucide-react';
export default function DocumentPreviewModal({ open, onClose, document }) {
  if (!open || !document) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-secondary/80 "></div>
      <div className="relative z-50 w-full max-w-lg p-4 bg-white shadow-xl md:max-w-xl rounded-2xl md:p-5 animate-fadeIn">
        <h2 className="text-lg font-semibold md:text-xl">Document Preview</h2>
        <p className="mb-3 text-sm text-tertiary">View the selected document</p>
        <div className="relative flex flex-col items-center justify-center w-full h-56 border border-dashed rounded-xl bg-gray-50">
          <FileText size={34} className="mb-2 text-tertiary" />
          <p className="text-tertiary">Document Preview</p>
          <p className="mt-1 text-sm text-secondary">{document.type}.pdf</p>
          <span className="absolute text-3xl md:text-4xl text-gray-400/40 rotate-[-25deg] select-none">
            Accessed via CrediSync
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 p-4 mt-5 text-sm bg-gray-50 rounded-xl">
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
        <div className="flex items-center justify-between gap-3 mt-6">
          <button
            onClick={onClose}
            className="w-full py-2 transition border rounded-lg border-subtext hover:bg-gray-100"
          >
            Close
          </button>
          <button className="w-full py-2 text-white transition rounded-lg bg-primary hover:bg-primary/90">
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
