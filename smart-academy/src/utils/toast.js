import { toast } from "sonner";

/**
 * Show a success toast
 * @param {string} message
 */
export const showSuccess = (message) => {
  toast.success(message);
};

/**
 * Show an error toast
 * @param {string} message
 */
export const showError = (message) => {
  toast.error(message);
};

/**
 * Show a loading toast
 * @param {string} message
 * @returns {string} toastId
 */
export const showLoading = (message) => {
  return toast.loading(message);
};

/**
 * Dismiss a toast by ID
 * @param {string} toastId
 */
export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};