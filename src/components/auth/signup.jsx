import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Loader } from 'lucide-react';
import RegistrationSubmittedModal from '../Modals/RegistrationSubmittedModal';

import { routePaths } from '../../constants/paths';
import PrivacyPolicyModal from '../Modals/privacyPolicyModal';
import TermConditionModal from '../Modals/TermConditionModal';
export default function SignUp() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showSubmittedModal, setShowSubmittedModal] = useState(false);
  useEffect(() => {
    document.body.style.overflow = showSubmittedModal ? 'hidden' : 'auto';
  }, [showSubmittedModal]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    organizationName: '',
    institutionType: '',
    ein: '',
    streetAddress: '',
    city: '',
    state: '',
    zip: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // clear error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // ===== VALIDATIONS (basic, you can adjust as needed) =====
    if (!formData.organizationName.trim()) newErrors.organizationName = 'Organization name is required';
    if (!formData.institutionType.trim()) newErrors.institutionType = 'Institution type is required';
    if (!formData.ein.trim()) newErrors.ein = 'EIN or Registration Number is required';
    if (!formData.streetAddress.trim()) newErrors.streetAddress = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zip.trim()) newErrors.zip = 'Zip is required';

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) newErrors.email = 'Enter a valid email';
    }

    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';

    if (!formData.password.trim()) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (!formData.confirmPassword.trim()) newErrors.confirmPassword = 'Confirm password is required';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (!termsAccepted || !privacyAccepted) newErrors.terms = 'You must accept Terms & Privacy Policy';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors in the form');
      return;
    }
    // ======================

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setShowSubmittedModal(true);
    }, 800);
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 lg:py-6 ">
      <div className="flex flex-col w-full gap-6 lg:flex-row ">
        {/* Left Image */}
        <div className="w-full lg:w-[45%] rounded-[30px] overflow-hidden border bg-white">
          <img
            src="/doctors-img.svg"
            alt="Medical professionals"
            className="w-full h-full object-cover max-h-[2040px] hidden lg:block"
          />
        </div>

        {/* Right Form Card */}
        <div className="w-full lg:w-[55%] bg-white lg:border  rounded-[30px] flex items-stretch">
          <div className="w-full lg:p-4 ">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold sm:text-3xl text-secondary">Institution Registration</h2>
              <p className="max-w-md mx-auto mt-2 text-sm text-tertiary sm:text-base">
                Register your institution to access the CrediSync credential verification platform.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Organization Name */}
              <div>
                <label className="block mb-1 text-[18px] font-semibold text-secondary">Organization Name</label>
                <input
                  name="organizationName"
                  type="text"
                  placeholder="Organization Name"
                  value={formData.organizationName}
                  onChange={handleChange}
                  className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                    errors.organizationName
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-primary'
                  }`}
                />
                {errors.organizationName && <p className="mt-1 text-xs text-red-500">{errors.organizationName}</p>}
              </div>

              {/* Institution Type */}
              <div>
                <label className="block mb-1 text-[18px] font-medium text-secondary">Institution Type</label>
                <select
                  name="institutionType"
                  value={formData.institutionType}
                  onChange={handleChange}
                  className={`w-full p-2.5 text-secondary border rounded-md bg-white focus:ring-2 focus:outline-none ${
                    errors.institutionType ? 'border-red-500 focus:ring-red-500' : 'border-gray-300  focus:ring-primary'
                  }`}
                >
                  <option className='text-tertiary' value="">Select Institution Type</option>
                  <option value="hospital">Hospital</option>
                  <option value="clinic">Clinic</option>
                  <option value="university">Agency</option>
                  <option value="other">Credentialing Organization</option>
                </select>
                {errors.institutionType && <p className="mt-1 text-xs text-red-500">{errors.institutionType}</p>}
              </div>

              {/* EIN */}
              <div>
                <label className="block mb-1 text-[18px] font-medium text-secondary">EIN or Registration Number</label>
                <input
                  name="ein"
                  type="text"
                  placeholder="xx-xxxxxxx"
                  value={formData.ein}
                  onChange={handleChange}
                  className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                    errors.ein ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                  }`}
                />
                {errors.ein && <p className="mt-1 text-xs text-red-500">{errors.ein}</p>}
              </div>

              {/* Street Address */}
              <div>
                <label className="block mb-1 text-[18px] font-medium text-secondary">Street Address</label>
                <input
                  name="streetAddress"
                  type="text"
                  placeholder="Enter Street Address"
                  value={formData.streetAddress}
                  onChange={handleChange}
                  className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                    errors.streetAddress ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                  }`}
                />
                {errors.streetAddress && <p className="mt-1 text-xs text-red-500">{errors.streetAddress}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block mb-1 text-[18px] font-medium text-secondary">City</label>
                <input
                  name="city"
                  type="text"
                  placeholder="Enter City"
                  value={formData.city}
                  onChange={handleChange}
                  className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                    errors.city ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                  }`}
                />
                {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
              </div>

              {/* State / Zip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block mb-1 text-[18px] font-medium text-secondary">State</label>
                  <input
                    name="state"
                    type="text"
                    placeholder="CA"
                    value={formData.state}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                      errors.state ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  {errors.state && <p className="mt-1 text-xs text-red-500">{errors.state}</p>}
                </div>
                <div>
                  <label className="block mb-1 text-[18px] font-medium text-secondary">Zip</label>
                  <input
                    name="zip"
                    type="text"
                    placeholder="Enter Zip"
                    value={formData.zip}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                      errors.zip ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  {errors.zip && <p className="mt-1 text-xs text-red-500">{errors.zip}</p>}
                </div>
              </div>

              {/* First / Last Name */}
              <div className="grid grid-cols-1 gap-4 ">
                <div>
                  <label className="block mb-1 text-[18px] font-medium text-secondary">First Name</label>
                  <input
                    name="firstName"
                    type="text"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                      errors.firstName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="block mb-1 text-[18px] font-medium text-secondary">Last Name</label>
                  <input
                    name="lastName"
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                      errors.lastName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block mb-1 text-[18px] font-medium text-secondary">Email Address</label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@hospital.org"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block mb-1 text-[18px] font-medium text-secondary">Phone Number</label>
                <input
                  name="phoneNumber"
                  type="tel"
                  placeholder="(555) 201-1488"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                    errors.phoneNumber ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                  }`}
                />
                {errors.phoneNumber && <p className="mt-1 text-xs text-red-500">{errors.phoneNumber}</p>}
              </div>

              {/* Password / Confirm */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block mb-1 text-[18px] font-medium text-secondary">Password</label>
                  <input
                    name="password"
                    type="password"
                    placeholder="Strong Password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                      errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
                </div>

                <div>
                  <label className="block mb-1 text-[18px] font-medium text-secondary">Confirm Password</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md focus:ring-2 focus:outline-none ${
                      errors.confirmPassword
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary'
                    }`}
                  />
                  {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">
                <input
                  id="terms"
                  type="checkbox"
                  checked={privacyAccepted && termsAccepted}
                  onChange={() => setShowPrivacy(true)}
                  className="mt-[3px] h-3.5 w-3.5 rounded border border-[#b6bfd1]"
                />
                <label htmlFor="terms" className="text-xs leading-snug sm:text-sm text-slate-600">
                  I agree to the{' '}
                  <button
                    type="button"
                    className="text-primary underline underline-offset-[2px]"
                    onClick={() => setShowTerms(true)}
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    className="text-primary underline underline-offset-[2px]"
                    onClick={() => setShowPrivacy(true)}
                  >
                    Privacy Policy
                  </button>
                  .
                </label>
              </div>
              {errors.terms && <p className="text-xs text-red-500 sm:text-sm">{errors.terms}</p>}

              {/* Modals */}
              <TermConditionModal
                open={showTerms}
                onClose={() => setShowTerms(false)}
                onAccept={() => setTermsAccepted(true)}
              />
              <PrivacyPolicyModal
                open={showPrivacy}
                onClose={() => setShowPrivacy(false)}
                onAccept={() => setPrivacyAccepted(true)}
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-2.5 rounded-md bg-primary text-white font-semibold hover:bg-[#123057] flex justify-center items-center"
              >
                {isLoading ? <Loader className="w-4 h-4 animate-spin" /> : 'Submit Registration'}
              </button>

              {/* Login Link */}
              <p className="text-sm font-medium text-center text-tertiary sm:text-base">
                Already have an account?{' '}
                <Link to={routePaths.LoginPage} className="font-semibold cursor-pointer text-primary hover:underline">
                  Log In
                </Link>
              </p>
              <RegistrationSubmittedModal
                open={showSubmittedModal}
                onClose={() => {
                  setShowSubmittedModal(false);
                  // navigate('/verify-email');
                }}
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
