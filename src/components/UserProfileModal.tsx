import React, { useState } from 'react';
import { User, Phone, Building2, Mail, ArrowRight, ShieldCheck, X } from 'lucide-react';
import { UserProgress } from '../types';
import { SectionSyncBadge } from './CloudSyncStatus';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useContentLocale } from '../i18n/contentRegistry';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onSaveProfile: (data: { name: string; email: string; phone: string; institution: string }) => Promise<boolean>;
}

const UserProfileModalComponent: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  progress,
  onSaveProfile,
}) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const [name, setName] = useState(progress.userName || '');
  const [email, setEmail] = useState(progress.userEmail || '');
  const [phone, setPhone] = useState(progress.userPhone || '');
  const [institution, setInstitution] = useState(progress.userInstitution || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setName(progress.userName || '');
      setEmail(progress.userEmail || '');
      setPhone(progress.userPhone || '');
      setInstitution(progress.userInstitution || '');
      setFormError(null);
    }
  }, [isOpen, progress.userName, progress.userEmail, progress.userPhone, progress.userInstitution]);

  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim() || !email.trim() || !phone.trim() || !institution.trim()) {
      setFormError(
        en
          ? 'Please fill in all fields (Name, Email, Phone Number, and Institution).'
          : 'Mohon isi seluruh data (Nama, Email, Nomor Telepon, dan Asal Instansi).'
      );
      return;
    }

    if (phone.trim().length < 10 || phone.trim().length > 20) {
      setFormError(en ? 'Phone number must be 10 to 20 characters.' : 'Nomor telepon harus 10 sampai 20 karakter.');
      return;
    }

    setIsSubmitting(true);
    const saved = await onSaveProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      institution: institution.trim(),
    });
    setIsSubmitting(false);
    if (!saved) {
      setFormError(en ? 'Profile was not saved. Please try again.' : 'Profil belum tersimpan. Silakan coba lagi.');
      return;
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-[#17212F]/70">
      <div className="relative w-full max-w-md bg-white dark:bg-[#1A2230] rounded-[24px] shadow-lg border border-[#D7DEE7] dark:border-[#344154] p-6 sm:p-8 text-[#17212F] dark:text-[#F1F5F9] space-y-6 overflow-hidden">

        {/* Close / Remind Me Later Button (Min 44x44px touch target) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label={en ? 'Close' : 'Tutup'}
          title={en ? 'Close' : 'Tutup'}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto mb-1">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {en ? 'Complete Learning Profile' : 'Lengkapi Profil Belajar'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
            {en
              ? 'To ensure your learning experience and certificate issuance go smoothly, please complete your profile below.'
              : 'Agar pengalaman belajar dan klaim sertifikat Anda berjalan lancar, mohon lengkapi data diri berikut.'}
          </p>
          <div className="flex justify-center pt-1">
            <SectionSyncBadge sectionId="general" />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {en ? 'Full Name' : 'Nama Lengkap'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={en ? 'Your Full Name' : 'Nama Lengkap Anda'}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] focus:border-amber-500 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {en ? 'Email Address' : 'Alamat Email'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                readOnly={Boolean(progress.userEmail)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. student@maxy.academy"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] focus:border-amber-500 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {en ? 'WhatsApp / Phone Number' : 'Nomor WhatsApp / Telepon'}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 08123456789"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] focus:border-amber-500 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {en ? 'Institution / University / Company' : 'Asal Instansi / Universitas / Perusahaan'}
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="e.g. Universitas Indonesia / Maxy Academy"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] focus:border-amber-500 transition-all"
                required
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/40 text-[#B42335] dark:text-[#FDA4AF] text-xs font-semibold">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-60 mt-2"
          >
            <span>{en ? 'Save Profile & Continue' : 'Simpan Profil & Lanjutkan'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#475569] dark:text-[#C0CAD8] pt-1 border-t border-slate-100 dark:border-slate-800">
          <ShieldCheck className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" />
          <span>
            {en
              ? 'Your data is secure and used for certificate accreditation'
              : 'Data Anda aman & digunakan untuk akreditasi sertifikat'}
          </span>
        </div>
      </div>
    </div>
  );
};

export const UserProfileModal = React.memo(UserProfileModalComponent);
