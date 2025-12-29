import { useState } from "react";
import { consentLogs } from "../../constants/legalAndConsentManagement/consentLogsData";
import DocumentViewModal from "../Modals/LegalAndConsentManagement/DocumentViewModal";

export default function ConsentLogsTable() {
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDocument(null);
    document.body.style.overflow = "auto";
  };

  const getStatusClass = (type) => {
    if (type === "Accepted") return "bg-green-100 text-green-800";
    if (type === "Revoke") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-700";
  };

  const handleRowClick = (log) => {
    setSelectedDocument(log);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full bg-white lg:p-4">
      <h2 className="text-lg font-semibold">Consent Logs</h2>
      <p className="mb-4 text-sm text-tertiary">
        System-level record of user consent actions, including type, version, and timestamp.
      </p>

      {/* ✅ MOBILE VIEW (Cards) */}
      <div className="grid gap-3 sm:hidden">
        {consentLogs.map((log, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleRowClick(log)}
            className="w-full p-4 text-left border border-gray-200 shadow-sm rounded-xl hover:bg-gray-50 active:bg-gray-100"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-secondary">User ID</p>
                <p className="text-sm break-all text-tertiary">{log.id}</p>
              </div>

              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(log.type)}`}>
                {log.type}
              </span>
            </div>

            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Consent Type</span>
                <span className="font-medium text-tertiary">{log.type}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Document Type</span>
                <span className="text-right text-tertiary">{log.doc}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Version</span>
                <span className="text-tertiary">{log.version}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Timestamp</span>
                <span className="text-right text-tertiary">{log.timestamp}</span>
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-500">Tap to view document →</p>
          </button>
        ))}
      </div>

      {/* TABLET/DESKTOP VIEW (Table) */}
      <div className="hidden overflow-hidden border border-gray-200 sm:block rounded-xl">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[760px] w-full">
            <thead className="bg-tertiary/5">
              <tr className="text-left">
                <th className="px-4 py-3 font-medium whitespace-nowrap">User ID</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Consent Type</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Document Type</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Version</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Timestamp</th>
              </tr>
            </thead>

            <tbody>
              {consentLogs.map((log, idx) => (
                <tr
                  key={idx}
                  className="text-sm border-t cursor-pointer border-tertiary/10 text-tertiary hover:bg-gray-50"
                  onClick={() => handleRowClick(log)}
                >
                  <td className="px-4 py-3 whitespace-nowrap">{log.id}</td>

                  <td className="px-4 py-3 font-semibold whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(log.type)}`}>
                      {log.type}
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">{log.doc}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{log.version}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DocumentViewModal
        isOpen={isModalOpen}
        onClose={closeModal}
        documentData={selectedDocument}
      />
    </div>
  );
}
