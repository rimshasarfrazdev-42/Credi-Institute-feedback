import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader } from "lucide-react";

import { routePaths } from "../../../constants/paths";
import RegistrationSubmittedModal from "../../Modals/RegistrationSubmittedModal";
import PrivacyPolicyModal from "../../Modals/privacyPolicyModal";
import TermsConditionsModal from "../../Modals/TermConditionModal";
import InstitutionTypeDropdown from "./institutionTypeDropdown";

import TextField from "../../auth/signUp/textField";
import PasswordField from "../signUp/passwordField";
import ConsentSection from "../signUp/consentSection";

import { initialFormData } from "../../../constants/signUp/initialState";
import { formatEIN, sanitizePhoneInput } from "../../../constants/signUp/formatters";
import {
  validateEmail,
  validateEIN,
  validatePassword,
  validatePhone,
  validateState,
  validateZip,
} from "../../../constants/signUp/validators";

export default function SignUpForm() {
  const navigate = useNavigate();

  // ===== Form state =====
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // ===== Password visibility =====
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ===== Consent state =====
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const consentAccepted = termsAccepted && privacyAccepted;

  // ===== Modal state =====
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showSubmittedModal, setShowSubmittedModal] = useState(false);

  // ===== Body scroll lock for submitted modal =====
  useEffect(() => {
    document.body.style.overflow = showSubmittedModal ? "hidden" : "auto";
  }, [showSubmittedModal]);

  // ===== Handlers =====
  const setFieldError = (name, msg) => setErrors((prev) => ({ ...prev, [name]: msg || "" }));

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "ein") {
      const formatted = formatEIN(value);
      setFormData((prev) => ({ ...prev, ein: formatted }));
      setFieldError("ein", "");
      return;
    }

    if (name === "phoneNumber") {
      const cleaned = sanitizePhoneInput(value);
      setFormData((prev) => ({ ...prev, phoneNumber: cleaned }));
      setFieldError("phoneNumber", "");
      return;
    }

    if (name === "state") {
      const v = value.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
      setFormData((prev) => ({ ...prev, state: v }));
      setFieldError("state", "");
      return;
    }

    if (name === "zip") {
      const v = value.replace(/[^\d-]/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, zip: v }));
      setFieldError("zip", "");
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldError(name, "");
  };

  const handleToggleConsent = (e) => {
    const checked = e.target.checked;
    setTermsAccepted(checked);
    setPrivacyAccepted(checked);
  };

  const validateAll = () => {
    const nextErrors = {};

    if (!formData.organizationName.trim()) nextErrors.organizationName = "Organization name is required";
    if (!formData.institutionType.trim()) nextErrors.institutionType = "Institution type is required";
    if (!formData.streetAddress.trim()) nextErrors.streetAddress = "Street address is required";
    if (!formData.city.trim()) nextErrors.city = "City is required";
    if (!formData.firstName.trim()) nextErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) nextErrors.lastName = "Last name is required";

    const einErr = validateEIN(formData.ein);
    if (einErr) nextErrors.ein = einErr;

    const stateErr = validateState(formData.state);
    if (stateErr) nextErrors.state = stateErr;

    const zipErr = validateZip(formData.zip);
    if (zipErr) nextErrors.zip = zipErr;

    const emailErr = validateEmail(formData.email);
    if (emailErr) nextErrors.email = emailErr;

    const phoneErr = validatePhone(formData.phoneNumber);
    if (phoneErr) nextErrors.phoneNumber = phoneErr;

    const pwErr = validatePassword(formData.password);
    if (pwErr) nextErrors.password = pwErr;

    if (!formData.confirmPassword) nextErrors.confirmPassword = "Confirm password is required";
    else if (formData.password !== formData.confirmPassword) nextErrors.confirmPassword = "Passwords do not match";

    if (!termsAccepted || !privacyAccepted) {
      nextErrors.consent = "You must accept Terms & Privacy Policy";
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = validateAll();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setShowSubmittedModal(true);
    }, 800);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          label="Organization Name"
          name="organizationName"
          placeholder="Organization Name"
          value={formData.organizationName}
          onChange={handleChange}
          error={errors.organizationName}
        />

        <InstitutionTypeDropdown
          value={formData.institutionType}
          error={errors.institutionType}
          onChange={(value) => {
            setFormData((prev) => ({ ...prev, institutionType: value }));
            setErrors((prev) => ({ ...prev, institutionType: "" }));
          }}
        />

        <TextField
          label="EIN or Registration Number"
          name="ein"
          placeholder="12-3456789"
          value={formData.ein}
          onChange={handleChange}
          error={errors.ein}
          inputMode="numeric"
          maxLength={10}
        />

        <TextField
          label="Street Address"
          name="streetAddress"
          placeholder="Enter Street Address"
          value={formData.streetAddress}
          onChange={handleChange}
          error={errors.streetAddress}
        />

        <TextField
          label="City"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
          error={errors.city}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="State"
            name="state"
            placeholder="CA"
            value={formData.state}
            onChange={handleChange}
            error={errors.state}
            maxLength={2}
            className="sm:col-span-2"
          />
          <TextField
            label="Zip"
            name="zip"
            placeholder="12345"
            value={formData.zip}
            onChange={handleChange}
            error={errors.zip}
            inputMode="numeric"
            maxLength={10}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="First Name"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            error={errors.firstName}
          />
          <TextField
            label="Last Name"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            error={errors.lastName}
          />
        </div>

        <TextField
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@hospital.org"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <TextField
          label="Phone Number"
          name="phoneNumber"
          type="tel"
          placeholder="+1 (555) 201-1488"
          value={formData.phoneNumber}
          onChange={handleChange}
          error={errors.phoneNumber}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PasswordField
            label="Password"
            name="password"
            placeholder="Strong Password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            show={showPassword}
            onToggleShow={() => setShowPassword((p) => !p)}
          />

          <PasswordField
            label="Confirm Password"
            name="confirmPassword"
            placeholder="Re-enter password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            show={showConfirmPassword}
            onToggleShow={() => setShowConfirmPassword((p) => !p)}
          />
        </div>

        {/* Consent */}
        <ConsentSection
          consentAccepted={consentAccepted}
          onToggleConsent={handleToggleConsent}
          onOpenTerms={() => setShowTerms(true)}
          onOpenPrivacy={() => setShowPrivacy(true)}
          error={errors.consent}
        />

        {/* Modals */}
        <TermsConditionsModal
          open={showTerms}
          onClose={() => setShowTerms(false)}
          onAccept={() => setTermsAccepted(true)}
        />

        <PrivacyPolicyModal
          open={showPrivacy}
          onClose={() => setShowPrivacy(false)}
          onAccept={() => setPrivacyAccepted(true)}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-md bg-primary text-white font-semibold hover:bg-[#123057] flex justify-center items-center disabled:opacity-60"
        >
          {isLoading ? <Loader className="w-4 h-4 animate-spin" /> : "Submit Registration"}
        </button>

        <p className="text-sm font-medium text-center text-tertiary sm:text-base">
          Already have an account?{" "}
          <Link to={routePaths.LoginPage} className="font-semibold cursor-pointer text-primary hover:underline">
            Log In
          </Link>
        </p>

        <RegistrationSubmittedModal
          open={showSubmittedModal}
          onClose={() => setShowSubmittedModal(false)}
        />
      </form>
    </>
  );
}
