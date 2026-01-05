export const initialPasswords = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};
export function validatePasswordForm(values) {
  const errors = {};
  if (!values.currentPassword) {
    errors.currentPassword = 'Current password is required.';
  }
  if (!values.newPassword) {
    errors.newPassword = 'New password is required.';
  } else if (values.newPassword.length < 8) {
    errors.newPassword = 'New password must be at least 8 characters.';
  }
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your new password.';
  } else if (values.newPassword !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}
