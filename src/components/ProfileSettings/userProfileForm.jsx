import { useState } from 'react';
import TermsAndConditionsModal from '../Modals/LegalAndConsentManagement/TermsAndConditionsModal';
import PrivacyPolicyModal from '../Modals/LegalAndConsentManagement/PrivacyPolicyModal';
export default function UserProfileForm({ user, onSave }) {
  const [formData, setFormData] = useState(user || {});
  const [isEditing, setIsEditing] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.(formData);
    setIsEditing(false);
  };
  const handleCancel = () => {
    setFormData(user || {});
    setIsEditing(false);
  };
  const handleCloseModal = () => setActiveModal(null);
  return (
    <>
      <div className="w-full p-4 mx-auto bg-white border border-gray-200 shadow-sm rounded-b-xl rounded-r-xl sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-secondary sm:text-[18px]">Profile Information</h2>
          <p className="mt-1 text-xs text-gray-500 sm:text-[14px]">
            Update your basic details and contact information.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px]">Organization Name</label>
              <input
                type="text"
                name="OrganizationName"
                value={formData.OrganizationName || ''}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter First Name"
                className="block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px]">Contact Person Name</label>
              <input
                type="text"
                name="ContactPersonName"
                value={formData.ContactPersonName || ''}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter Last Name"
                className="block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px]">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleChange}
                disabled
                className="block w-full px-3 py-2 mt-1 text-sm text-gray-500 bg-gray-100 border border-gray-200 rounded-lg cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px]">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone || ''}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="(555) 201-1488"
                className="block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px]">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="1200 Lakeshore Dr, Suite 200"
                className="block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>
          </div>
          <p className="text-xs text-gray-500 sm:text-[14px]">
            View{' '}
            <button
              type="button"
              className="font-medium underline text-primary underline-offset-2"
              onClick={() => setActiveModal('TermsAndConditions')}
            >
              Terms &amp; Conditions
            </button>{' '}
            and{' '}
            <button
              type="button"
              className="font-medium underline text-primary underline-offset-2"
              onClick={() => setActiveModal('PrivacyPolicy')}
            >
              Privacy Policy
            </button>
            .
          </p>
          <div className="flex flex-col gap-3 mt-4 sm:flex-row">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex justify-center px-5 py-2 text-sm font-medium text-white bg-[#143A76] rounded-lg hover:bg-[#0f2d59]"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex justify-center px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex justify-center px-5 py-2 text-sm font-medium text-white bg-[#143A76] rounded-lg hover:bg-[#0f2d59]"
                >
                  Save Changes
                </button>
              </>
            )}
          </div>
        </form>
      </div>
      {activeModal === 'TermsAndConditions' && <TermsAndConditionsModal closeModal={handleCloseModal} />}
      {activeModal === 'PrivacyPolicy' && <PrivacyPolicyModal closeModal={handleCloseModal} />}
    </>
  );
}
