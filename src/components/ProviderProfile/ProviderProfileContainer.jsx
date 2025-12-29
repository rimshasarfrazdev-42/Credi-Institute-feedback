import { useEffect, useState } from 'react';
import WelcomeBanner from '../DashBoard/WelcomeBanner';
import Overview from './Overview';
import Documents from './Documents';
import DocumentPreviewModal from '../Modals/ProviderProfile/DocumentPreviewModal';
import Affiliations from './Affiliations';
import LicensesBoardCertifications from './LicensesBoardCertifications';
const ProviderProfileContainer = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const percentage = 95;
  const pathLength = 251.33;
  const strokeDashoffset = pathLength * (1 - percentage / 100);
  const handleView = (doc) => {
    setSelectedDoc(doc);
    setPreviewOpen(true);
  };
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return <Overview />;
      case 'Documents':
        return <Documents onView={handleView} />;
      case 'Affiliations':
        return (
          <Affiliations
            data={[
              { facility: 'Memorial Hospital', role: 'Attending Physician', start: 'Jan 2020', end: 'Present' },
              { facility: 'City Medical Center', role: 'Consulting Physician', start: 'Mar 2021', end: 'Present' },
              { facility: 'Community Health Clinic', role: 'Staff Physician', start: 'Jun 2018', end: 'Dec 2019' },
            ]}
          />
        );
      case 'Licenses & Certifications':
        return (
          <LicensesBoardCertifications
            data={[
              {
                license: 'A123456',
                state: 'CA',
                board: 'Medical Board of California',
                status: 'Active',
                expiry: '2026-12-31',
              },
              {
                license: 'NY987654',
                state: 'NY',
                board: 'New York State Education Department',
                status: 'Active',
                expiry: '2027-03-31',
              },
              {
                license: 'ABIM-89012',
                state: 'CA',
                board: 'Medical Board of California',
                status: 'Active',
                expiry: '2026-12-31',
              },
            ]}
          />
        );
      default:
        return <Overview />;
    }
  };
  useEffect(() => {
    document.body.style.overflow = previewOpen ? 'hidden' : 'auto';
  }, [previewOpen]);
  return (
    <>
      <WelcomeBanner heading="Dr. Sarah Johnson" subHeading="Physician - Internal Medicine">
        <div className="relative flex items-center justify-center">
          <svg viewBox="0 0 200 120" className="w-full max-w-[160px]" aria-hidden="true">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
            <path
              d="M20 100 A80 80 0 0 1 180 100"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="13"
              strokeLinecap="round"
            />

            <path
              d="M20 100 A80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="absolute top-[60%] -translate-y-1/2 flex flex-col items-center">
            <span className="text-2xl font-semibold text-black"> {percentage}%</span>
            <span className="mt-1  text-sm font-medium text-tertiary">Overall Readiness</span>
          </div>
        </div>
      </WelcomeBanner>
      <div className="w-full h-full mt-4">
        <div className="flex items-center p-1 py-2 border w-fit bg-tertiary/5 rounded-t-xl border-tertiary/10">
          <button
            onClick={() => setActiveTab('Overview')}
            className={`px-2 py-2 rounded-lg flex gap-2 ${activeTab === 'Overview' ? 'bg-white shadow-sm' : 'opacity-45'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('Documents')}
            className={`px-2 py-2 rounded-lg flex gap-2 ${activeTab === 'Documents' ? 'bg-white shadow-sm' : 'opacity-45'}`}
          >
            Documents
          </button>
          <button
            onClick={() => setActiveTab('Affiliations')}
            className={`px-2 py-2 rounded-lg flex gap-2 ${activeTab === 'Affiliations' ? 'bg-white shadow-sm' : 'opacity-45'}`}
          >
            Affiliations
          </button>
          <button
            onClick={() => setActiveTab('Licenses & Certifications')}
            className={`px-2 py-2 rounded-lg flex gap-2 ${activeTab === 'Licenses & Certifications' ? 'bg-white shadow-sm' : 'opacity-45'}`}
          >
            Licenses & Certifications
          </button>
        </div>
        <div className="relative w-full px-4 pb-4 bg-white border rounded-b-xl">{renderTabContent()}</div>
      </div>
      <DocumentPreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} document={selectedDoc} />
    </>
  );
};
export default ProviderProfileContainer;
