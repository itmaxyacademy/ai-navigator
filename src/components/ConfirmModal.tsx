import React from 'react';
import { X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModalComponent: React.FC<ConfirmModalProps> = ({
  isOpen,
  title = 'Konfirmasi',
  message,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17212F]/70 p-4">
      <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 max-w-md w-full shadow-lg relative text-left">
        <button
          type="button"
          onClick={onCancel}
          className="absolute top-3 right-3 p-1.5 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <h3 className="text-lg font-bold text-[#17212F] dark:text-white mb-3">{title}</h3>
        <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8] mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white rounded-xl hover:bg-[#E2E8F0] dark:hover:bg-[#344154] cursor-pointer text-xs font-bold"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-amber-600 text-white rounded-xl hover:bg-amber-500 cursor-pointer text-xs font-bold"
          >
            Ya, Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export const ConfirmModal = React.memo(ConfirmModalComponent);
