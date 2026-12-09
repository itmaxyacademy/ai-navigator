import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Award, Sparkles, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useContentLocale } from '../i18n/contentRegistry';

interface MilestoneCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  tierCompleted: 'tier1' | 'tier2';
  onOpenCertificate: () => void;
}

const MilestoneCelebrationModalComponent: React.FC<MilestoneCelebrationModalProps> = ({
  isOpen,
  onClose,
  tierCompleted,
  onOpenCertificate,
}) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  useEffect(() => {
    if (isOpen) {
      // Trigger grand confetti fireworks burst
      try {
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.5 },
          colors: tierCompleted === 'tier2' 
            ? ['#a855f7', '#ec4899', '#f59e0b', '#3b82f6', '#10b981']
            : ['#10b981', '#3b82f6', '#f59e0b', '#6366f1'],
        });
      } catch (e) {
        console.error('Confetti error:', e);
      }
    }
  }, [isOpen, tierCompleted]);

  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const isTier2 = tierCompleted === 'tier2';

  return (
    <div className="fixed inset-0 bg-[#17212F]/75 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-lg relative text-center text-[#17212F] dark:text-[#F1F5F9]">
        {/* Close Button */}
        <button
          type="button"
          aria-label={en ? 'Close achievement modal' : 'Tutup modal pencapaian'}
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Trophy Icon Badge */}
        <div className="space-y-3">
          <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center border ${
            isTier2
              ? 'bg-[#FFB034] border-amber-400 text-[#17212F]'
              : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-[#13734D] dark:text-[#64D6A1]'
          }`}>
            {isTier2 ? <Trophy className="w-8 h-8" /> : <Award className="w-8 h-8" />}
          </div>

          <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] block">
            {en ? 'Curriculum Milestone Unlocked' : 'Pencapaian Kurikulum Terbuka'}
          </span>

          <h2 className="text-2xl font-bold text-[#17212F] dark:text-white leading-tight">
            {isTier2
              ? 'Master AI Navigator Qualified'
              : (en ? 'Tier 1 Fundamentals Complete' : 'Tier 1 Fundamental Selesai')}
          </h2>

          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8] leading-relaxed max-w-md mx-auto">
            {isTier2
              ? (en
                  ? 'Congratulations! You have completed all 20 Master AI Navigator curriculum modules. Your digital certificate and academic transcript are ready to issue.'
                  : 'Selamat! Anda telah menyelesaikan seluruh 20 Modul Kurikulum Master AI Navigator dengan sempurna. Dokumen sertifikat digital dan transkrip akademik Anda siap diterbitkan.')
              : (en
                  ? 'Congratulations! You completed all 10 Fundamental Modules and are eligible to issue your Tier 1 AI Navigator Certificate.'
                  : 'Selamat! Anda berhasil menyelesaikan 10 Modul Tingkat Fundamental. Anda telah resmi memenuhi syarat penerbitan Sertifikat Tier 1 AI Navigator.')}
          </p>
        </div>

        {/* Accomplishment Highlights Card */}
        <div className="relative z-10 p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-left space-y-2.5 text-xs text-[#17212F] dark:text-[#F1F5F9]">
          <div className="flex items-center justify-between font-bold border-b border-[#D7DEE7] dark:border-[#344154] pb-2">
            <span className="text-[#475569] dark:text-[#C0CAD8]">
              {en ? 'Achievement Summary:' : 'Ringkasan Pencapaian:'}
            </span>
            <span className="font-mono text-[#13734D] dark:text-[#64D6A1]">
              {en ? '100% Verified' : '100% Terverifikasi'}
            </span>
          </div>
          <div className="space-y-1.5 text-[11px]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
              <span>
                {isTier2
                  ? (en ? '20 Complete Modules (Tier 1 + Tier 2 Master)' : '20 Modul Lengkap (Tier 1 + Tier 2 Master)')
                  : (en ? '10 Complete Modules (Tier 1 Fundamental)' : '10 Modul Lengkap (Tier 1 Fundamental)')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
              <span>
                {en
                  ? 'All Simulator Practices & Self Assessments Completed'
                  : 'Seluruh Praktik Simulator & Evaluasi Mandiri Selesai'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
              <span>
                {en
                  ? 'Digital Certificate & Academic Transcript Ready'
                  : 'Dokumen Sertifikat Digital & Transkrip Akademik Ready'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 space-y-2.5 pt-1">
          <button
            onClick={() => {
              onClose();
              onOpenCertificate();
            }}
            className="w-full py-3.5 rounded-2xl font-bold text-xs text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
          >
            <Award className="w-4 h-4 stroke-[2]" />
            <span>{en ? 'Open & Claim Official Certificate' : 'Buka & Klaim Sertifikat Resmi'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white font-semibold text-xs transition-all cursor-pointer"
          >
            {en ? 'Continue Learning' : 'Lanjut Belajar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const MilestoneCelebrationModal = React.memo(MilestoneCelebrationModalComponent);
