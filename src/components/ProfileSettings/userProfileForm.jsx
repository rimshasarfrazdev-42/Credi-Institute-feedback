import { useEffect, useState } from 'react';
import TermsAndConditionsModal from '../Modals/LegalAndConsentManagement/TermsAndConditionsModal';
import PrivacyPolicyModal from '../Modals/LegalAndConsentManagement/PrivacyPolicyModal';

export default function UserProfileForm({ user, onSave }) {
  const [formData, setFormData] = useState(user || {});
  const [isEditing, setIsEditing] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const [errors, setErrors] = useState({
    OrganizationName: '',
    ContactPersonName: '',
    phone: '',
    address: '',
  });

  // keep form in sync if user prop changes (only when NOT editing)
  useEffect(() => {
    if (isEditing) return;
    setFormData(user || {});
    setErrors({
      OrganizationName: '',
      ContactPersonName: '',
      phone: '',
      address: '',
    });
  }, [user, isEditing]);

  const normalizePhone = (v) => String(v || '').replace(/[^\d+]/g, ''); // keeps digits/+ only
  const digitsOnly = (v) => String(v || '').replace(/[^\d]/g, '');

  // ✅ do NOT depend on isEditing closure; accept editing flag
  const validateAll = (values, editing = false) => {
    const next = {
      OrganizationName: '',
      ContactPersonName: '',
      phone: '',
      address: '',
    };

    const org = String(values.OrganizationName || '').trim();
    const contact = String(values.ContactPersonName || '').trim();
    const phoneRaw = String(values.phone || '').trim();
    const address = String(values.address || '').trim();

    if (!org) next.OrganizationName = 'Organization Name is required';
    else if (org.length < 2) next.OrganizationName = 'Organization Name must be at least 2 characters';

    if (!contact) next.ContactPersonName = 'Contact Person Name is required';
    else if (contact.length < 2) next.ContactPersonName = 'Contact Person Name must be at least 2 characters';

    // ✅ validate phone/address ONLY while editing
    if (editing) {
      if (!phoneRaw) next.phone = 'Phone is required';
      else {
        const d = digitsOnly(phoneRaw);
        if (d.length < 7 || d.length > 15) next.phone = 'Phone must be 7 to 15 digits';
      }

      if (!address) next.address = 'Address is required';
      else if (address.length < 5) next.address = 'Address must be at least 5 characters';
    }

    return next;
  };

  const validateField = (name, values, editing = false) => {
    const v = validateAll(values, editing);
    return v[name] || '';
  };

  const hasErrors = (errs) => Object.values(errs).some(Boolean);

  // ✅ always validate against the latest state (no stale formData usage)
  const setField = (name, value) => {
    setFormData((prev) => {
      const nextValues = { ...prev, [name]: value };

      // if error exists, update it live
      setErrors((prevErr) => {
        if (!prevErr[name]) return prevErr;
        return { ...prevErr, [name]: validateField(name, nextValues, isEditing) };
      });

      return nextValues;
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      setField(name, normalizePhone(value));
      return;
    }

    setField(name, value);
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const nextValues = { ...formData };
    setErrors((prev) => ({ ...prev, [name]: validateField(name, nextValues, isEditing) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ submit implies editing validations apply
    const v = validateAll(formData, true);
    setErrors(v);

    if (hasErrors(v)) return;

    onSave?.({
      ...formData,
      OrganizationName: String(formData.OrganizationName || '').trim(),
      ContactPersonName: String(formData.ContactPersonName || '').trim(),
      phone: String(formData.phone || '').trim(),
      address: String(formData.address || '').trim(),
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(user || {});
    setIsEditing(false);
    setErrors({
      OrganizationName: '',
      ContactPersonName: '',
      phone: '',
      address: '',
    });
  };

  return (
    <>
      <div className="w-full p-4 mx-auto bg-white border border-gray-200 shadow-sm rounded-b-xl lg:rounded-r-xl sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-secondary sm:text-[18px]">Profile Information</h2>
          <p className="mt-1 text-xs text-gray-500 sm:text-[14px]">
            Update your basic details and contact information.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px] mb-2">Organization Name</label>
              <input
                type="text"
                name="OrganizationName"
                value={formData.OrganizationName || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={!isEditing}
                placeholder="Enter Organization Name"
                className={`block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border rounded-lg shadow-sm
                  focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed
                  ${errors.OrganizationName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.OrganizationName ? <p className="mt-1 text-sm text-red-500">{errors.OrganizationName}</p> : null}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px] mb-2">Contact Person Name</label>
              <input
                type="text"
                name="ContactPersonName"
                value={formData.ContactPersonName || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={!isEditing}
                placeholder="Enter Contact Person Name"
                className={`block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border rounded-lg shadow-sm
                  focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed
                  ${errors.ContactPersonName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.ContactPersonName ? (
                <p className="mt-1 text-sm text-red-500">{errors.ContactPersonName}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px] mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                disabled
                className="block w-full px-3 py-2 mt-1 text-sm text-gray-500 bg-gray-100 border border-gray-200 rounded-lg cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px]  mb-2">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={!isEditing}
                placeholder="(555) 201-1488"
                className={`block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border rounded-lg shadow-sm
                  focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed
                  ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.phone ? <p className="mt-1 text-sm text-red-500">{errors.phone}</p> : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 sm:text-[18px] mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={!isEditing}
                placeholder="1200 Lakeshore Dr, Suite 200"
                className={`block w-full px-3 py-2 mt-1 text-sm text-gray-900 bg-white border rounded-lg shadow-sm
                  focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed
                  ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.address ? <p className="mt-1 text-sm text-red-500">{errors.address}</p> : null}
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
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation(); // ✅ important (prevents parent click handlers)
                  setIsEditing(true);
                  setErrors({
                    OrganizationName: '',
                    ContactPersonName: '',
                    phone: '',
                    address: '',
                  });
                }}
                className="inline-flex justify-center px-5 py-2 text-sm font-medium text-white bg-[#143A76] rounded-lg hover:bg-[#0f2d59]"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  type="submit"
                  className="inline-flex justify-center px-5 py-2 text-sm font-medium text-white bg-[#143A76] rounded-lg hover:bg-[#0f2d59]"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleCancel();
                  }}
                  className="inline-flex justify-center px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </form>
      </div>

      {activeModal === 'TermsAndConditions' && <TermsAndConditionsModal closeModal={() => setActiveModal(null)} />}
      {activeModal === 'PrivacyPolicy' && <PrivacyPolicyModal closeModal={() => setActiveModal(null)} />}
    </>
  );
}
