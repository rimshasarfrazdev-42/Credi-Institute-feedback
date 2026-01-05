import React, { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import { documents } from "../../constants/providerProfile/documentsData";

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
      if (!node.contains(e.target)) setOpenIndex(null);
    }

    document.addEventListener("mousedown", handleDocClick);
    return () => document.removeEventListener("mousedown", handleDocClick);
  }, [openIndex]);

  const StatusPill = ({ status }) => (
    <span
      className={`inline-flex px-3 py-1 text-xs rounded-full font-medium ${
        status === "Verified"
          ? "bg-[#22C55E]/10 text-[#22C55E]"
          : "bg-[#D7AE0B]/10 text-[#D7AE0B]"
      }`}
    >
      {status}
    </span>
  );

  return (
    <div className="w-full mt-4 bg-white sm:p-2">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-semibold md:text-xl">Credential Documents</h2>
          <p className="text-sm text-tertiary">{documents.length} documents on file</p>
        </div>
      </div>

      {/* ✅ Mobile / Tablet: Card layout */}
      <div className="mt-4 space-y-3 lg:hidden">
        {documents.map((doc, i) => (
          <div key={i} className="p-4 border rounded-xl bg-gray-50/30">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold truncate text-secondary">{doc.type}</p>
                <p className="text-xs truncate text-tertiary">{doc.issuer}</p>
              </div>

              <div className="relative shrink-0" ref={(el) => (actionRefs.current[i] = el)}>
                <button
                  className="p-1 transition rounded hover:bg-gray-200"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                  aria-haspopup="menu"
                  aria-label="Open actions"
                >
                  <MoreVertical size={18} className="text-subtext" />
                </button>

                {openIndex === i && (
                  <div className="absolute right-0 z-40 text-sm bg-white border rounded-lg shadow-md top-9 w-44 text-secondary">
                    <button
                      onClick={() => {
                        onView(doc);
                        setOpenIndex(null);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-gray-100 whitespace-nowrap"
                    >
                      Preview Document
                    </button>
                    <button
                      onClick={() => {
                        onEdit(doc);
                        setOpenIndex(null);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-gray-100"
                    >
                      Review
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>
                <p className="text-xs text-tertiary">Expiry Date</p>
                <p className="text-secondary">{doc.expiry}</p>
              </div>
              <div>
                <p className="text-xs text-tertiary">Status</p>
                <StatusPill status={doc.status} />
              </div>
              <div className="col-span-2">
                <p className="text-xs text-tertiary">Last Verified</p>
                <p className="text-secondary">{doc.lastVerified}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Desktop: Table layout */}
      <div className="hidden mt-4 overflow-x-auto border lg:block rounded-xl">
        <table className="w-full text-sm min-w-[900px]">
          <thead className="border-b bg-tertiary/10 text-secondary">
            <tr>
              <th className="p-3 font-medium text-left whitespace-nowrap">Document Type</th>
              <th className="p-3 font-medium text-left whitespace-nowrap">Issuer</th>
              <th className="p-3 font-medium text-left whitespace-nowrap">Expiry Date</th>
              <th className="p-3 font-medium text-left whitespace-nowrap">Status</th>
              <th className="p-3 font-medium text-left whitespace-nowrap">Last Verified</th>
              <th className="p-3 font-medium text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc, i) => (
              <tr key={i} className="border-b last:border-none text-tertiary bg-gray-50/30">
                <td className="p-3 text-secondary">{doc.type}</td>
                <td className="p-3">{doc.issuer}</td>
                <td className="p-3">{doc.expiry}</td>
                <td className="p-3">
                  <StatusPill status={doc.status} />
                </td>
                <td className="p-3">{doc.lastVerified}</td>

                <td className="relative p-3 text-right" ref={(el) => (actionRefs.current[i] = el)}>
                  <button
                    className="p-1 transition rounded hover:bg-gray-200"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    aria-expanded={openIndex === i}
                    aria-haspopup="menu"
                    aria-label="Open actions"
                  >
                    <MoreVertical size={18} className="text-subtext" />
                  </button>

                  {openIndex === i && (
                    <div className="absolute z-40 text-sm bg-white border rounded-lg shadow-md right-6 top-10 w-44 text-secondary">
                      <button
                        onClick={() => {
                          onView(doc);
                          setOpenIndex(null);
                        }}
                        className="w-full px-3 py-2 text-left hover:bg-gray-100 whitespace-nowrap"
                      >
                        Preview Document
                      </button>
                      <button
                        onClick={() => {
                          onEdit(doc);
                          setOpenIndex(null);
                        }}
                        className="w-full px-3 py-2 text-left hover:bg-gray-100"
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
