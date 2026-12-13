const toastListeners = new Set();
const confirmListeners = new Set();
let toastCounter = 0;

export function pushToast({ title, description = "", variant = "success", duration = 4000 }) {
  const id = ++toastCounter;
  const payload = { id, title, description, variant, duration };
  toastListeners.forEach((listener) => listener(payload));
  return id;
}

export function openConfirmModal({
  title,
  description = "",
  confirmText = "Confirm",
  cancelText = "Cancel",
  destructive = false,
}) {
  return new Promise((resolve) => {
    if (confirmListeners.size === 0) {
      resolve({ isConfirmed: false });
      return;
    }
    const payload = {
      title,
      description,
      confirmText,
      cancelText,
      destructive,
      resolve,
    };
    confirmListeners.forEach((listener) => listener(payload));
  });
}

export function subscribeToToasts(listener) {
  toastListeners.add(listener);
  return () => toastListeners.delete(listener);
}

export function subscribeToConfirm(listener) {
  confirmListeners.add(listener);
  return () => confirmListeners.delete(listener);
}
