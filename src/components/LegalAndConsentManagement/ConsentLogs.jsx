import { useState } from "react";
import { consentLogs } from "../../constants/legalAndConsentManagement/consentLogsData";
import DocumentViewModal from "../Modals/LegalAndConsentManagement/DocumentViewModal";
import NoDataComponent from "../shared/noDataComponent";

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
    <div className="w-full bg-white lg:p-2">
      <h2 className="text-lg font-semibold">Consent Logs</h2>
      <p className="mb-4 text-sm text-tertiary">
        System-level record of user consent actions, including type, version, and timestamp.
      </p>

      {/*  Single table for ALL screens + horizontal scroll only on mobile */}
      <div className="overflow-x-auto border rounded-lg sm:mx-0">
        <div className="min-w-[760px]  sm:px-0">
          <table className="w-full text-sm text-left border-collapse [&_th]:border-0 [&_td]:border-0">
            <thead className="border-b bg-tertiary/5 border-tertiary/10">
              <tr className="text-secondary">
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
                  className="border-b cursor-pointer last:border-none border-tertiary/10 text-tertiary hover:bg-gray-50"
                  onClick={() => handleRowClick(log)}
                >
                  <td className="px-4 py-3 whitespace-nowrap">{log.id}</td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(
                        log.type,
                      )}`}
                    >
                      {log.type}
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">{log.doc}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{log.version}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{log.timestamp}</td>
                </tr>
              ))}

              {!consentLogs?.length && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-tertiary">
                   <NoDataComponent/>
                  </td>
                </tr>
              )}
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
