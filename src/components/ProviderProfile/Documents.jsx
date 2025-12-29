import React, { useRef, useState, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import { documents } from '../../constants/providerProfile/documentsData';
export default function Documents({ onEdit = () => {}, onView = () => {} }) {
  const [openIndex, setOpenIndex] = useState(null);
  const actionRefs = useRef({});
  useEffect(() => {
    function handleDocClick(e) {
      if (openIndex === null) return;
      const node = actionRefs.current[openIndex];
      if (!node) {
        setOpenIndex(null);
        return;
      }
      if (!node.contains(e.target)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener('mousedown', handleDocClick);
    return () => document.removeEventListener('mousedown', handleDocClick);
  }, [openIndex]);
  return (
    <div className="w-full bg-white p-5">
      <h2 className="text-lg md:text-xl font-semibold">Credential Documents</h2>
      <p className="text-sm text-tertiary mb-4">{documents.length} documents on file</p>
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-sm">
          <thead className="bg-tertiary/10 text-secondary border-b">
            <tr>
              <th className="p-3 text-left font-medium">Document Type</th>
              <th className="p-3 text-left font-medium">Issuer</th>
              <th className="p-3 text-left font-medium">Expiry Date</th>
              <th className="p-3 text-left font-medium">Status</th>
              <th className="p-3 text-left font-medium">Last Verified</th>
              <th className="p-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc, i) => (
              <tr key={i} className="border-b last:border-none text-tertiary bg-gray-50/30">
                <td className="p-3">{doc.type}</td>
                <td className="p-3">{doc.issuer}</td>
                <td className="p-3">{doc.expiry}</td>
                <td className="p-3 ">
                  <span
                    className={`px-3 py-1 text-xs rounded-full  font-medium  ${
                      doc.status === 'Verified' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#D7AE0B]/10 text-[#D7AE0B]'
                    }`}
                  >
                    {doc.status}
                  </span>
                </td>
                <td className="p-3">{doc.lastVerified}</td>
                <td className="relative p-3 text-right" ref={(el) => (actionRefs.current[i] = el)}>
                  <button
                    className="p-1 rounded hover:bg-gray-200 transition"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    aria-expanded={openIndex === i}
                    aria-haspopup="menu"
                    aria-label="Open actions"
                  >
                    <MoreVertical size={18} className="text-subtext" />
                  </button>

                  {openIndex === i && (
                    <div className="absolute right-6 top-10 w-36 bg-white border shadow-md rounded-lg text-sm z-40 text-secondary">
                      <button
                        onClick={() => {
                          onView(doc);
                          setOpenIndex(null);
                        }}
                        className="w-full text-left px-3 py-1 hover:bg-gray-100"
                      >
                        Preview Document
                      </button>
                      <button
                        onClick={() => {
                          onEdit(doc);
                          setOpenIndex(null);
                        }}
                        className="w-full text-left px-3 py-1 hover:bg-gray-100"
                      >
                        Review
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
