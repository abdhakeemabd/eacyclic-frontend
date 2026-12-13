import { pushToast, openConfirmModal } from '@/utils/feedbackBus';

export const showSuccess = (title, text = '', timer = 4000) => {
  pushToast({
    title,
    description: text,
    variant: 'success',
    duration: timer,
  });
  return Promise.resolve({ isConfirmed: true });
};

export const showError = (title, text = '', timer = 5000) => {
  pushToast({
    title,
    description: text,
    variant: 'error',
    duration: timer,
  });
  return Promise.resolve({ isConfirmed: true });
};

export const showWarning = (title, text = '', timer = 4500) => {
  pushToast({
    title,
    description: text,
    variant: 'warning',
    duration: timer,
  });
  return Promise.resolve({ isConfirmed: true });
};

export const showInfo = (title, text = '', timer = 3500) => {
  pushToast({
    title,
    description: text,
    variant: 'info',
    duration: timer,
  });
  return Promise.resolve({ isConfirmed: true });
};

export const showConfirm = (title, text = '', confirmText = 'Confirm', tone = '') => {
  const isDestructive =
    (typeof tone === 'object' ? Boolean(tone?.destructive) : String(tone).includes('rose') || String(tone).includes('red') || String(tone).includes('destructive')) ||
    /cancel|delete|remove/i.test(confirmText);

  return openConfirmModal({
    title,
    description: text,
    confirmText,
    cancelText: typeof tone === 'object' && tone?.cancelText ? tone.cancelText : 'Cancel',
    destructive: isDestructive,
  });
};
