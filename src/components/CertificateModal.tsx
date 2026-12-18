import React, { useState, useRef } from 'react';
import { Award, X, CheckCircle2, Download, Printer, Compass, ShieldCheck, Mail, User, Crown, ExternalLink, BookOpen, Loader2, Lock, FileText, Clock, AlertCircle, Languages } from 'lucide-react';
import { UserProgress } from '../types';
import { issueCertificateApi, translateCapstoneTitleApi, updateAccountProfile } from '../services/api';
import { MODULES_DATA } from '../data/modulesData';
import { isCertificateEligible } from '../lib/gamification';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { EnContentBundle, loadEnContentBundle, useContentLocale } from '../i18n/contentRegistry';

export interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  certType?: 'capstone' | 'completion';
  onSaveCertDetails?: (
    name: string,
    email: string,
    phone?: string,
    institution?: string,
    certUuid?: string,
    certNumber?: string,
    certType?: 'capstone' | 'completion'
  ) => void;
  onOpenCapstone?: () => void;
  packages?: Record<string, { price: number; fake_price: number; name?: string; certificate_bg_image?: string | null; certificate_bg_image_capstone?: string | null }>;
}

const DEFAULT_NAME_FONT_PX = 33;
const MAX_NAME_WIDTH_PX = 720;
const MIN_NAME_FONT_PX = 12;

function measureSingleLineNameFontSize(nameText: string): number {
  const trimmed = nameText.trim();
  if (!trimmed) return DEFAULT_NAME_FONT_PX;

  let widthAtDefault = trimmed.length * 18.8;
  if (typeof document !== 'undefined') {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.font = `700 ${DEFAULT_NAME_FONT_PX}px "Garet", "Plus Jakarta Sans", sans-serif`;
        const measured = ctx.measureText(trimmed).width * 1.035;
        if (measured > 0) widthAtDefault = measured;
      }
    } catch {
      // Fallback to character estimate
    }
  }

  if (widthAtDefault <= MAX_NAME_WIDTH_PX) {
    return DEFAULT_NAME_FONT_PX;
  }

  const scaled = (MAX_NAME_WIDTH_PX / widthAtDefault) * DEFAULT_NAME_FONT_PX;
  return Math.max(MIN_NAME_FONT_PX, Math.floor(scaled * 10) / 10);
}

const CertificateModalComponent: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  progress,
  certType = 'capstone',
  onSaveCertDetails,
  onOpenCapstone,
  packages,
}) => {
  // Fixed name priority: official account name (userName) > certName. Never the capstone submission name.
  const actualUserName = (progress as any)?.userName || progress?.certName || '';
  const actualUserEmail = (progress as any)?.userEmail || progress?.capstoneSubmission?.email || progress?.certEmail || '';
  const actualUserPhone = (progress as any)?.userPhone || progress?.certPhone || '';
  const actualUserInstitution = (progress as any)?.userInstitution || progress?.certInstitution || '';

  const [userName, setUserName] = useState(actualUserName || '');
  const [userEmail, setUserEmail] = useState(actualUserEmail || '');
  const [userPhone, setUserPhone] = useState(actualUserPhone || '');
  const [userInstitution, setUserInstitution] = useState(actualUserInstitution || '');
  // Always show verification input form first before displaying certificate as requested
  const [isVerified, setIsVerified] = useState(false);
  const [certUuid, setCertUuid] = useState<string>('');
  const [certNumber, setCertNumber] = useState<string>('');
  const [verifyUrl, setVerifyUrl] = useState<string>('https://maxy.academy/verifier');
  const [isIssuing, setIsIssuing] = useState<boolean>(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [activePageTab, setActivePageTab] = useState<number>(1);
  const [bilingualCapstone, setBilingualCapstone] = useState<{ source: string; primaryText: string; translatedText: string } | null>(null);
  const [isTranslatingCapstone, setIsTranslatingCapstone] = useState<boolean>(false);

  const page1Ref = useRef<HTMLDivElement>(null);
  const page2Ref = useRef<HTMLDivElement>(null);
  const page3Ref = useRef<HTMLDivElement>(null);
  const page4Ref = useRef<HTMLDivElement>(null);
  const previewAreaRef = useRef<HTMLDivElement>(null);
  const recipientNameRef = useRef<HTMLSpanElement>(null);
  const [certWidth, setCertWidth] = useState(850);
  const resolvedDisplayName = (userName || '').trim() || 'AI Navigator Student';
  const [nameFontSize, setNameFontSize] = useState<number>(() => measureSingleLineNameFontSize(resolvedDisplayName));
  const [nameScaleX, setNameScaleX] = useState<number>(1);
  const syncedKeyRef = useRef<string>('');
  useEscapeKey(isOpen, onClose);
  const { language, enBundle: ctxEnBundle } = useContentLocale();
  const en = language === 'en';
  const [certLang, setCertLang] = useState<'id' | 'en'>(language);
  const [certEnBundle, setCertEnBundle] = useState<EnContentBundle | null>(ctxEnBundle);
  const certEn = certLang === 'en';

  React.useEffect(() => {
    if (isOpen) {
      setCertLang(language);
    }
  }, [isOpen, language]);

  React.useEffect(() => {
    if (certLang !== 'en') return;
    if (ctxEnBundle) {
      setCertEnBundle(ctxEnBundle);
      return;
    }
    let cancelled = false;
    loadEnContentBundle()
      .then((b) => {
        if (!cancelled) setCertEnBundle(b);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [certLang, ctxEnBundle]);

  const localizedModules = React.useMemo(() => {
    if (!certEn || !certEnBundle) return MODULES_DATA;
    return MODULES_DATA.map((m) => certEnBundle.modules[String(m.id)] || m);
  }, [certEn, certEnBundle]);

  React.useLayoutEffect(() => {
    const computeFit = () => {
      let nextSize = measureSingleLineNameFontSize(resolvedDisplayName);
      let nextScaleX = 1;

      const el = recipientNameRef.current;
      if (el) {
        const prevSize = el.style.fontSize;
        const prevTransform = el.style.transform;
        el.style.transform = 'none';
        el.style.fontSize = `${DEFAULT_NAME_FONT_PX}px`;
        const domWidthAtDefault = el.scrollWidth;

        if (domWidthAtDefault <= MAX_NAME_WIDTH_PX) {
          nextSize = DEFAULT_NAME_FONT_PX;
        } else if (domWidthAtDefault > 0) {
          const exactScaled = ((MAX_NAME_WIDTH_PX - 4) / domWidthAtDefault) * DEFAULT_NAME_FONT_PX;
          nextSize = Math.max(MIN_NAME_FONT_PX, Math.floor(exactScaled * 10) / 10);
          el.style.fontSize = `${nextSize}px`;
          const fittedWidth = el.scrollWidth;
          if (fittedWidth > MAX_NAME_WIDTH_PX && fittedWidth > 0) {
            nextScaleX = Number((MAX_NAME_WIDTH_PX / fittedWidth).toFixed(4));
          }
        }

        el.style.fontSize = prevSize;
        el.style.transform = prevTransform;
      }

      setNameFontSize((prev) => (Math.abs(prev - nextSize) > 0.05 ? nextSize : prev));
      setNameScaleX((prev) => (Math.abs(prev - nextScaleX) > 0.001 ? nextScaleX : prev));
    };

    computeFit();
    let active = true;
    if (typeof document !== 'undefined' && (document as any).fonts?.ready) {
      (document as any).fonts.ready.then(() => {
        if (active) computeFit();
      });
    }
    return () => {
      active = false;
    };
  }, [isOpen, isVerified, certType, activePageTab, resolvedDisplayName]);

  React.useEffect(() => {
    if (!isOpen || !isVerified) return;
    const container = previewAreaRef.current;
    if (!container) return;

    const updateWidth = () => {
      const nextWidth = container.getBoundingClientRect().width;
      if (nextWidth > 0) {
        setCertWidth(nextWidth);
      }
    };

    updateWidth();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(container);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [isOpen, isVerified, activePageTab]);

  React.useEffect(() => {
    setActivePageTab(1);
  }, [isOpen, certType]);

  const rawCapstoneTitleForEffect = progress?.capstoneTitle || progress?.capstoneSubmission?.title || (progress as any)?.certTitle || null;

  React.useEffect(() => {
    if (!isOpen || certType !== 'capstone' || !rawCapstoneTitleForEffect) return;
    const trimmed = String(rawCapstoneTitleForEffect).trim();
    if (!trimmed) return;
    if (bilingualCapstone?.source === trimmed) return;

    let cancelled = false;
    setIsTranslatingCapstone(true);
    translateCapstoneTitleApi(trimmed)
      .then((res) => {
        if (!cancelled) {
          setBilingualCapstone({
            source: trimmed,
            primaryText: res.primaryText || trimmed,
            translatedText: res.translatedText || trimmed,
          });
        }
      })
      .finally(() => {
        if (!cancelled) setIsTranslatingCapstone(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, certType, rawCapstoneTitleForEffect, bilingualCapstone?.source]);

  React.useEffect(() => {
    if (!isOpen) {
      syncedKeyRef.current = '';
      setVerifyError(null);
      return;
    }
    const uName = (progress as any)?.userName || progress?.certName || '';
    const uEmail = (progress as any)?.userEmail || progress?.certEmail || progress?.capstoneSubmission?.email || '';
    const uPhone = (progress as any)?.userPhone || progress?.certPhone || '';
    const uInst = (progress as any)?.userInstitution || progress?.certInstitution || '';

    if (uName) setUserName(uName);
    if (uEmail) setUserEmail(uEmail);
    if (uPhone) setUserPhone(uPhone);
    if (uInst) setUserInstitution(uInst);

    const isCapstoneType = (certType === 'capstone');
    const emailKey = uEmail || progress.userEmail || 'user';
    const localKeyUuid = `ainav_cert_uuid_${emailKey}_${certType}`;
    const localKeyNum = `ainav_cert_num_${emailKey}_${certType}`;
    const cachedLocalUuid = typeof localStorage !== 'undefined' ? localStorage.getItem(localKeyUuid) : null;
    const cachedLocalNum = typeof localStorage !== 'undefined' ? localStorage.getItem(localKeyNum) : null;

    const initialUuid = isCapstoneType
      ? (progress.capstoneCertUuid || cachedLocalUuid || '')
      : (progress.completionCertUuid || progress.certUuid || cachedLocalUuid || (progress as any)?.uuid || '');
    const initialNum = isCapstoneType
      ? (progress.capstoneCertNumber || cachedLocalNum || '')
      : (progress.completionCertNumber || progress.certNumber || cachedLocalNum || '');

    if (initialUuid) setCertUuid(initialUuid);
    if (initialNum) setCertNumber(initialNum);

    // Auto-verify if all required details exist or if certificate was already requested
    if (progress?.certRequested || (uName && uEmail)) {
      setIsVerified(true);
    } else {
      setIsVerified(false);
    }

    const extraData = {
      capstone_title: progress.capstoneTitle || progress.capstoneSubmission?.title || null,
      capstone_url: progress.capstoneUrl || progress.capstoneSubmission?.capstoneUrl || '#',
      capstone_status: progress.capstoneStatus || 'approved',
      capstone_score: progress.capstoneScore ?? (progress.capstoneSubmission as any)?.score ?? null,
      mentor_name: progress.assignedMentorName || 'Admin / Mentor Maxy',
      completed_modules_count: (progress.completedModules || []).length || 20,
    };

    // Fetch official database-backed certificate UUID & number once per modal open/certType/user
    const syncKey = `${certType}:${uName}:${uEmail}`;
    // Never request a certificate from the server until its own requirement is met.
    const canIssueNow = isCapstoneType
      ? progress.capstoneStatus === 'approved'
      : isCertificateEligible(progress);
    if (canIssueNow && uName && uEmail && syncedKeyRef.current !== syncKey) {
      syncedKeyRef.current = syncKey;
      setIsIssuing(true);
      issueCertificateApi(uName, uEmail, certType, extraData)
        .then((res) => {
          setIsIssuing(false);
          if (res?.success && res?.data?.uuid) {
            setCertUuid(res.data.uuid);
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem(localKeyUuid, res.data.uuid);
              if (res.data.certificate_number) localStorage.setItem(localKeyNum, res.data.certificate_number);
            }
            if (res.data.certificate_number) setCertNumber(res.data.certificate_number);
            if (res.data.verify_url) setVerifyUrl(res.data.verify_url);
            if (onSaveCertDetails) {
              onSaveCertDetails(uName, uEmail, uPhone, uInst, res.data.uuid, res.data.certificate_number, certType);
            }
          } else if (!initialUuid) {
            // Fallback generated UUID only if no existing UUID
            const fallbackUuid = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
              ? crypto.randomUUID()
              : `${Math.random().toString(36).substring(2, 10)}-${Math.random().toString(36).substring(2, 6)}-4${Math.random().toString(36).substring(2, 5)}-a${Math.random().toString(36).substring(2, 5)}-${Date.now().toString(36)}${Math.random().toString(36).substring(2, 6)}`;
            setCertUuid(fallbackUuid);
            const numPrefix = isCapstoneType ? '/AIN/CAPSTONE/' : '/AIN/NAV/';
            const fallbackNum = `No. ${String(Date.now()).slice(-4)}${numPrefix}${new Date().getFullYear()}`;
            setCertNumber(fallbackNum);
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem(localKeyUuid, fallbackUuid);
              localStorage.setItem(localKeyNum, fallbackNum);
            }
          }
        })
        .catch(() => {
          setIsIssuing(false);
        });
    }
  }, [isOpen, certType, progress?.userName, progress?.certName, progress?.userEmail, progress?.capstoneCertUuid, progress?.completionCertUuid, progress?.certUuid, progress?.capstoneStatus, (progress?.completedModules || []).length]);

  if (!isOpen) return null;

  const userTier = progress.userTier || 'free';
  const hasTier2 = Boolean(progress.hasTier2 || progress.paidTiers?.includes('tier2') || userTier === 'tier2');
  const hasMentor = Boolean(progress.assignedMentorId || progress.assignedMentorName);
  const hasCapstone = Boolean(progress.capstoneSubmission || (progress.capstoneTitle && progress.capstoneUrl));
  const isEligible = isCertificateEligible(progress);

  // Completion certificate = all modules done. The CAAI certificate (capstone) has its own rule below.
  if (certType === 'completion' && !isEligible) {
    const targetTotal = hasTier2 ? 20 : 10;
    const completedCount = (progress.completedModules || []).filter(id => id <= targetTotal).length;
    const remainingCount = Math.max(0, targetTotal - completedCount);

    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#17212F]/70">
        <div className="relative w-full max-w-lg bg-white dark:bg-[#1A2230] rounded-[24px] shadow-lg border border-[#D7DEE7] dark:border-[#344154] p-8 text-center space-y-5">
          <button
            type="button"
            aria-label={en ? 'Close certificate modal' : 'Tutup modal sertifikat'}
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center mx-auto text-[#A94F00] dark:text-[#FFC15C]">
            <Lock className="w-7 h-7" />
          </div>

          <div>
            <h3 className="font-black text-xl text-slate-900 dark:text-white">
              {en ? 'Graduation Certificate Locked' : 'Sertifikat Kelulusan Terkunci'}
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-2 leading-relaxed">
              {en ? (
                <>Official certificates can only be issued once you have completed <strong className="text-[#A94F00] dark:text-[#FFC15C]">100% of required modules</strong>.</>
              ) : (
                <>Sertifikat resmi hanya dapat diterbitkan apabila Anda telah menyelesaikan <strong className="text-[#A94F00] dark:text-[#FFC15C]">100% seluruh modul</strong> pembelajaran.</>
              )}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs space-y-2 text-left">
            <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
              <span>{en ? 'Plan Status:' : 'Status Paket:'}</span>
              <span className="text-[#A94F00] dark:text-[#FFC15C] uppercase">{hasTier2 ? 'Tier 2 VIP Master' : userTier === 'tier1' ? 'Tier 1 Basic' : 'Free Trial'}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>{en ? 'Requirement:' : 'Syarat Kelulusan:'}</span>
              <span>{en ? `100% (Modules 1 to ${targetTotal})` : `100% (Modul 1 s/d Modul ${targetTotal})`}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>{en ? 'Modules Completed:' : 'Modul Diselesaikan:'}</span>
              <span className="font-mono text-[#13734D] dark:text-[#64D6A1] font-bold">{completedCount} / {targetTotal} {en ? 'Modules' : 'Modul'}</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden mt-1">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (completedCount / targetTotal) * 100)}%` }}
              />
            </div>
          </div>

          <p className="text-xs font-semibold text-slate-400">
            {userTier === 'free'
              ? (en
                ? 'Please upgrade to Tier 1 or Tier 2 and complete all modules to unlock your certificate.'
                : 'Silakan upgrade ke Paket Tier 1 atau Tier 2 dan selesaikan seluruh modul untuk membuka sertifikat.')
              : (en
                ? `Complete ${remainingCount} remaining modules to claim your graduation certificate!`
                : `Selesaikan ${remainingCount} modul tersisa untuk klaim sertifikat kelulusan Anda!`)}
          </p>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all shadow-md cursor-pointer"
          >
            {en ? 'Continue Learning' : 'Lanjutkan Belajar Modul'}
          </button>
        </div>
      </div>
    );
  }

  const isCapstoneApproved = progress.capstoneStatus === 'approved';
  const isCapstoneRevision = progress.capstoneStatus === 'revision' || progress.capstoneStatus === 'rejected';
  const isCapstoneInReview = progress.capstoneStatus === 'in_review' || progress.capstoneStatus === 'submitted';

  // Capstone requirement ONLY applies when student wants to open/print the CAAI Capstone Certificate
  if (certType === 'capstone' && !isCapstoneApproved) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#17212F]/70">
        <div className="relative w-full max-w-lg bg-white dark:bg-[#1A2230] rounded-[24px] shadow-lg border border-[#D7DEE7] dark:border-[#344154] p-6 sm:p-8 text-center space-y-5">
          <button
            type="button"
            aria-label={en ? 'Close capstone status modal' : 'Tutup modal status capstone'}
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto border ${isCapstoneRevision
            ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400'
            : 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C]'
            }`}>
            {isCapstoneRevision ? <AlertCircle className="w-7 h-7" /> : <Clock className="w-7 h-7" />}
          </div>

          <div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold mb-2 border ${isCapstoneRevision
              ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/40'
              : 'bg-amber-50 dark:bg-amber-500/20 text-[#A94F00] dark:text-[#FFC15C] border-amber-200 dark:border-amber-500/40'
              }`}>
              <Award className="w-3.5 h-3.5" />
              <span>
                {isCapstoneRevision
                  ? (en ? 'Capstone Needs Revision' : 'Capstone Perlu Revisi')
                  : (en ? 'Official CAAI Certificate: Capstone Review' : 'Sertifikat Resmi CAAI: Review Capstone')}
              </span>
            </div>
            <h3 className="font-black text-xl text-slate-900 dark:text-white">
              {!hasCapstone
                ? (en ? 'Capstone Project Not Submitted Yet' : 'Capstone Project Belum Dikumpulkan')
                : isCapstoneRevision
                  ? (en ? 'Capstone Task Needs Revision' : 'Tugas Capstone Perlu Revisi')
                  : (en ? 'Awaiting Mentor Approval' : 'Menunggu Approval Mentor')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {!hasCapstone
                ? (en
                  ? 'The official CAAI Level 1 certificate requires submitting a Capstone Project (Title & Project Link).'
                  : 'Sertifikat resmi CAAI Level 1 mewajibkan pengumpulan Capstone Project (Judul & Link Proyek).')
                : isCapstoneRevision
                  ? (en
                    ? 'Your mentor has reviewed your Capstone submission and requested revisions. Check the feedback notes below and resubmit.'
                    : 'Mentor telah meninjau tugas Capstone Anda dan meminta perbaikan. Silakan cek catatan feedback mentor di bawah ini dan kumpulkan ulang tugas Anda.')
                  : (en
                    ? 'Your Capstone Project submission is saved and under mentor review. Your official CAAI certificate can be printed once approved.'
                    : 'Pengajuan Capstone Project Anda telah tersimpan dan sedang direview oleh Mentor. Sertifikat resmi CAAI dapat dicetak setelah disetujui (Approved).')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs space-y-2.5 text-left">
            <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
              <span className="font-bold">{en ? 'Assigned Mentor:' : 'Mentor Pembimbing:'}</span>
              <span className="font-extrabold text-indigo-700 dark:text-indigo-400">{progress.assignedMentorName || 'Admin / Mentor Maxy'}</span>
            </div>
            <div className="flex justify-between items-start text-slate-700 dark:text-slate-300 gap-2">
              <span className="font-bold shrink-0">{en ? 'Capstone Title:' : 'Judul Capstone:'}</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200 text-right truncate max-w-[240px]">
                {progress.capstoneTitle || progress.capstoneSubmission?.title || (en ? 'Not filled' : 'Belum Diisi')}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
              <span className="font-bold">{en ? 'Review Status:' : 'Status Review:'}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase border ${isCapstoneRevision
                ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/40'
                : isCapstoneInReview
                  ? 'bg-amber-50 dark:bg-amber-500/20 text-[#A94F00] dark:text-amber-300 border-amber-200 dark:border-amber-500/40'
                  : 'bg-slate-100 dark:bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-500/40'
                }`}>
                {!hasCapstone
                  ? (en ? 'Not Submitted' : 'Belum Mengajukan')
                  : isCapstoneRevision
                    ? (en ? 'Needs Revision' : 'Perlu Revisi')
                    : (en ? 'Under Review' : 'Sedang Direview')}
              </span>
            </div>
            {progress.capstoneNotes && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px]">
                <span className="font-bold block text-rose-500 dark:text-rose-400 text-[10.5px]">{en ? 'Mentor Evaluation Feedback:' : 'Catatan / Feedback Evaluasi Mentor:'}</span>
                <p className="italic mt-1 leading-relaxed text-slate-800 dark:text-slate-200 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
                  "{progress.capstoneNotes}"
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            {onOpenCapstone && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCapstone();
                }}
                className={`flex-1 py-3 rounded-2xl font-black text-xs transition-all shadow-lg cursor-pointer flex items-center justify-center gap-1.5 ${isCapstoneRevision
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  }`}
              >
                <FileText className="w-4 h-4" />
                <span>
                  {isCapstoneRevision
                    ? (en ? 'Fix & Resubmit' : 'Perbaiki & Kumpulkan Ulang')
                    : !hasCapstone
                      ? (en ? 'Fill & Submit Capstone' : 'Isi & Kumpulkan Capstone')
                      : (en ? 'View / Edit Capstone Submission' : 'Lihat / Edit Pengajuan Capstone')}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 rounded-2xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-all cursor-pointer"
            >
              {en ? 'Close' : 'Tutup'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isCapstone = certType === 'capstone';
  const assetBaseUrl = ((import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/app/').replace(/\/?$/, '/');
  const baseTemplateImage = isCapstone
    ? `${assetBaseUrl}certificates/caai-template.png`
    : `${assetBaseUrl}certificates/completion-template.png`;
  const showTranscriptPages = !isCapstone;

  const isTier1 = !hasTier2;
  const displayModules = isTier1 ? localizedModules.slice(0, 10) : localizedModules;

  // Split modules into 10-module chunks per page for large, crisp, legible 13.5px font rendering
  const part1Modules = displayModules.slice(0, 10);
  const part2Modules = displayModules.slice(10, 20);
  const part3Modules = displayModules.slice(20);

  const actualCapstoneTitle = progress.capstoneTitle || progress.capstoneSubmission?.title || (progress as any).certTitle || null;
  const capstoneTitle = (certType === 'capstone')
    ? (actualCapstoneTitle ? String(actualCapstoneTitle).trim() : null)
    : null;
  const capstonePrimaryText = capstoneTitle
    ? (bilingualCapstone?.source === capstoneTitle ? bilingualCapstone.primaryText : capstoneTitle)
    : '';
  const capstoneTranslatedText = capstoneTitle
    ? (bilingualCapstone?.source === capstoneTitle ? bilingualCapstone.translatedText : '')
    : '';

  const rawCapstoneScore =
    progress.capstoneScore ??
    (progress.capstoneSubmission as any)?.score ??
    (progress as any)?.score ??
    null;
  const capstoneScoreValue =
    isCapstone &&
      rawCapstoneScore !== null &&
      rawCapstoneScore !== undefined &&
      String(rawCapstoneScore).trim() !== ''
      ? rawCapstoneScore
      : null;

  const now = new Date();
  const monthName = now.toLocaleDateString(certEn ? 'en-US' : 'id-ID', { month: 'long' });
  const monthNameEn = now.toLocaleDateString('en-US', { month: 'long' });
  const monthNameId = now.toLocaleDateString('id-ID', { month: 'long' });
  const dayNum = now.getDate();
  const yearNum = now.getFullYear();
  const certIssueDateStr = certEn
    ? `Jakarta, ${monthNameEn} ${dayNum}, ${yearNum}`
    : `Jakarta, ${dayNum} ${monthNameId} ${yearNum}`;
  const validUntilStr = `${dayNum} ${monthName} ${yearNum + 2}`;
  const cleanUuidValue = (certUuid || (progress as any)?.certUuid || '').replace(/^UUID:\s*/i, '');
  const displayUuidLine = cleanUuidValue ? `UUID: ${cleanUuidValue}` : (isIssuing ? 'UUID: Loading...' : 'UUID:');
  const recipientDisplayName = resolvedDisplayName;
  const recipientStrokePx = Number(((nameFontSize / DEFAULT_NAME_FONT_PX) * 0.85).toFixed(2));
  const headingGradId = `cert-heading-grad-${certType}`;

  const handleVerifyCert = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyError(null);
    if (!userName.trim()) {
      setVerifyError(en ? 'Please enter your Full Name for certificate verification.' : 'Mohon isi Nama Lengkap untuk verifikasi sertifikat.');
      return;
    }
    if (!userEmail.trim()) {
      setVerifyError(en ? 'Please enter your Email Address for certificate verification.' : 'Mohon isi Alamat Email untuk verifikasi sertifikat.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail.trim())) {
      setVerifyError(en ? 'Invalid email format. Please double-check.' : 'Format email tidak valid. Mohon periksa kembali.');
      return;
    }

    // Validation for CAAI Capstone Certificate: requires Capstone Project & Mentor Approval
    if (certType === 'capstone') {
      if (!hasCapstone) {
        if (onOpenCapstone) {
          onClose();
          onOpenCapstone();
        } else {
          setVerifyError(en
            ? 'Issuing the official CAAI Certificate requires submitting a Capstone Project (Title & Project Link).'
            : 'Penerbitan Sertifikat Resmi CAAI memerlukan pengumpulan Capstone Project (Judul & Link Project).');
        }
        return;
      }
      if (progress.capstoneStatus !== 'approved') {
        const statusMsg = progress.capstoneStatus === 'revision'
          ? (en ? 'Needs Revision (Notes: ' + (progress.capstoneNotes || 'Revise your project') + ')' : 'Perlu Revisi (Catatan: ' + (progress.capstoneNotes || 'Perbaiki proyek Anda') + ')')
          : progress.capstoneStatus === 'in_review'
            ? (en ? 'Under Mentor Review' : 'Sedang Direview Mentor')
            : (en ? 'Awaiting Mentor Approval' : 'Menunggu Approval Mentor');
        setVerifyError(en
          ? 'Issuing the official CAAI Certificate requires Mentor approval for your Capstone Project. Current status: ' + statusMsg + '.'
          : 'Penerbitan Sertifikat Resmi CAAI memerlukan persetujuan Capstone Project oleh Mentor. Status saat ini: ' + statusMsg + '.');
        return;
      }
    }

    setIsIssuing(true);
    let canVerify = true;
    try {
      const extraData = {
        capstone_title: progress.capstoneTitle || progress.capstoneSubmission?.title || null,
        capstone_url: progress.capstoneUrl || progress.capstoneSubmission?.capstoneUrl || '#',
        capstone_status: progress.capstoneStatus || 'approved',
        capstone_score: progress.capstoneScore ?? (progress.capstoneSubmission as any)?.score ?? null,
        mentor_name: progress.assignedMentorName || 'Admin / Mentor Maxy',
        completed_modules_count: (progress.completedModules || []).length || 20,
      };

      // Sinkronkan nama (dan phone/institusi) ke akun agar users.name ikut terbarui.
      // Kegagalan jaringan tidak boleh menghentikan penerbitan sertifikat.
      try {
        const accountToken = typeof localStorage !== 'undefined' ? localStorage.getItem('maxy_access_token') : null;
        if (accountToken) {
          await updateAccountProfile(accountToken, {
            name: userName.trim(),
            phone: userPhone.trim(),
            institution: userInstitution.trim(),
          });
        }
      } catch (profileErr) {
        console.warn('updateAccountProfile failed, continuing certificate issuance:', profileErr);
      }

      const res = await issueCertificateApi(userName.trim(), userEmail.trim(), certType, extraData);
      if (res.success && res.data) {
        setCertUuid(res.data.uuid);
        setCertNumber(res.data.certificate_number);
        setVerifyUrl(res.data.verify_url);

        const emailKey = userEmail.trim() || progress.userEmail || 'user';
        const localKeyUuid = `ainav_cert_uuid_${emailKey}_${certType}`;
        const localKeyNum = `ainav_cert_num_${emailKey}_${certType}`;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(localKeyUuid, res.data.uuid);
          if (res.data.certificate_number) localStorage.setItem(localKeyNum, res.data.certificate_number);
        }

        if (onSaveCertDetails) {
          onSaveCertDetails(
            userName.trim(),
            userEmail.trim(),
            userPhone.trim(),
            userInstitution.trim(),
            res.data.uuid,
            res.data.certificate_number,
            certType
          );
        }
      } else {
        if (res.error) {
          setVerifyError('Peringatan: ' + res.error);
          canVerify = false;
        } else if (onSaveCertDetails) {
          onSaveCertDetails(userName.trim(), userEmail.trim(), userPhone.trim(), userInstitution.trim(), undefined, undefined, certType);
        }
      }
    } catch (err) {
      console.error('Cert issuance error:', err);
    } finally {
      setIsIssuing(false);
      if (canVerify) setIsVerified(true);
    }
  };

  // Off-screen clone capture helper: completely prevents visible preview flicker or expansion
  const captureOffscreenNode = async (el: HTMLElement, toJpegFn: (node: HTMLElement, options?: any) => Promise<string>): Promise<string> => {
    const wrapper = document.createElement('div');
    wrapper.style.position = 'fixed';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '-9999px';
    wrapper.style.width = '1123px';
    wrapper.style.height = '794px';
    wrapper.style.zIndex = '-9999';
    wrapper.style.overflow = 'hidden';
    wrapper.style.backgroundColor = '#ffffff';

    const cloned = el.cloneNode(true) as HTMLElement;
    cloned.style.display = 'block';
    cloned.style.width = '1123px';
    cloned.style.height = '794px';
    cloned.style.margin = '0';
    cloned.style.borderRadius = '0';
    cloned.style.border = 'none';

    // Force scaler wrapper to adapt to 1123px width instead of screen width
    const scaler = cloned.querySelector('.cert-scaler') as HTMLElement;
    if (scaler) {
      scaler.style.transform = `scale(${1123 / 850})`;
    }

    wrapper.appendChild(cloned);
    document.body.appendChild(wrapper);

    try {
      const dataUrl = await toJpegFn(cloned, {
        quality: 0.98,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
      });
      return dataUrl;
    } finally {
      if (document.body.contains(wrapper)) {
        document.body.removeChild(wrapper);
      }
    }
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    // Give React a tick to mount all 4 page refs in DOM before capturing offscreen clones
    await new Promise((r) => setTimeout(r, 80));

    if (!page1Ref.current || (showTranscriptPages && !page2Ref.current)) {
      setIsDownloading(false);
      return;
    }

    const p1 = page1Ref.current;
    const p2 = showTranscriptPages ? page2Ref.current : null;
    const p3 = showTranscriptPages ? page3Ref.current : null;
    const p4 = showTranscriptPages ? page4Ref.current : null;

    const safeName = (userName || 'Siswa').replace(/[^a-zA-Z0-9]/g, '_');

    try {
      const [{ toJpeg }, { default: jsPDF }] = await Promise.all([
        import('html-to-image'),
        import('jspdf'),
      ]);

      // Capture off-screen clones so the visible preview on screen NEVER flickers or expands
      const imgData1 = await captureOffscreenNode(p1, toJpeg);
      let imgData2: string | null = null;
      if (p2) {
        imgData2 = await captureOffscreenNode(p2, toJpeg);
      }
      let imgData3: string | null = null;
      if (p3) {
        imgData3 = await captureOffscreenNode(p3, toJpeg);
      }
      let imgData4: string | null = null;
      if (p4) {
        imgData4 = await captureOffscreenNode(p4, toJpeg);
      }

      const pdfWidth = 297;
      const pdfHeight = 210;
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

      // Page 1: Sertifikat Utama
      pdf.addImage(imgData1, 'JPEG', 0, 0, pdfWidth, pdfHeight);

      // Page 2: Transkrip Part 1 (only for Completion Certificate)
      if (imgData2) {
        pdf.addPage();
        pdf.addImage(imgData2, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      // Page 3: Transkrip Part 2
      if (imgData3) {
        pdf.addPage();
        pdf.addImage(imgData3, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      // Page 4: Transkrip Part 3 (kept for >20 modules)
      if (imgData4) {
        pdf.addPage();
        pdf.addImage(imgData4, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      pdf.save(isCapstone ? `Sertifikat_CAAI_Capstone_${safeName}.pdf` : `Sertifikat_AI_Navigator_${safeName}.pdf`);
    } catch (err) {
      console.warn('html-to-image PDF error, triggering print dialog:', err);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  // Helper: render a single module row for the full-width transcript table
  const completedIds = progress.completedModules || [];
  const completedCredits = displayModules.filter((m) => completedIds.includes(m.id)).length;
  const renderModuleRow = (m: (typeof MODULES_DATA)[0], globalIdx: number, localIdx: number) => {
    const isDone = completedIds.includes(m.id);
    return (
      <tr key={m.id} style={{ backgroundColor: localIdx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
        <td style={{ padding: '4px 8px', fontFamily: 'monospace', color: '#334155', fontWeight: 800, textAlign: 'center', borderRight: '1px solid #cbd5e1', fontSize: '13px', width: '42px' }}>
          {globalIdx}
        </td>
        <td style={{ padding: '4px 10px', fontWeight: 800, color: '#0f172a', fontSize: '13.5px', lineHeight: 1.3 }}>
          {m.title}
          <span style={{ display: 'block', fontSize: '11px', color: '#475569', fontWeight: 500, marginTop: '1px' }}>{m.subtitle}</span>
        </td>
        <td style={{ padding: '4px 8px', textAlign: 'center', fontWeight: 700, color: '#0f172a', borderLeft: '1px solid #cbd5e1', fontSize: '12.5px', width: '70px' }}>
          {isDone ? (certEn ? '1 Credit' : '1 JP') : '-'}
        </td>
        <td style={{ padding: '4px 8px', textAlign: 'center', borderLeft: '1px solid #cbd5e1', width: '80px', fontWeight: 700, color: '#0f172a', fontSize: '11.5px', letterSpacing: '0.03em' }}>
          {isDone ? (certEn ? 'PASSED' : 'LULUS') : (certEn ? 'NOT YET' : 'BELUM')}
        </td>
      </tr>
    );
  };

  const totalPages = showTranscriptPages
    ? 1 + 1 + (part2Modules.length > 0 ? 1 : 0) + (part3Modules.length > 0 ? 1 : 0)
    : 1;

  return (
    <div className="fixed inset-0 z-50 bg-[#17212F]/70 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] max-w-5xl w-full p-4 sm:p-8 space-y-6 shadow-lg relative my-4 sm:my-8 text-[#17212F] dark:text-[#F1F5F9]">
        {/* Close Button (shown floating only on verification form; verified view integrates it in the header bar so it never overlaps controls) */}
        {!isVerified && (
          <button
            type="button"
            aria-label={en ? 'Close certificate modal' : 'Tutup modal sertifikat'}
            onClick={onClose}
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] p-2.5 flex items-center justify-center text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] border border-[#D7DEE7] dark:border-[#344154] transition-colors cursor-pointer z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Verification Step Form (Request Sertifikasi) */}
        {!isVerified ? (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C]">
                {en ? 'Graduation Certificate Request' : 'Permintaan Sertifikat Kelulusan'}
              </span>
              <h2 className="text-2xl font-bold text-[#17212F] dark:text-white tracking-tight">
                {en ? 'Certificate Identity Details' : 'Data Identitas Sertifikat'}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] max-w-md mx-auto leading-relaxed">
                {en ? (
                  <>Your official Name &amp; Email are auto-filled from your registered Maxy Academy account for your <strong>Certificate of Completion &amp; Curriculum Transcript</strong>.</>
                ) : (
                  <>Nama &amp; Email resmi dicetak otomatis sesuai akun terdaftar Anda pada sistem Maxy Academy untuk <strong>Certificate of Completion &amp; Transkrip Kurikulum Modul</strong>.</>
                )}
              </p>
            </div>

            <form onSubmit={handleVerifyCert} className="space-y-4 max-w-md mx-auto bg-[#F8FAFC] dark:bg-[#222D3D] p-6 sm:p-7 rounded-[18px] border border-[#D7DEE7] dark:border-[#344154] text-xs">
              {/* Nama Lengkap Siswa (Terkunci Sesuai Akun Terdaftar) */}
              <div className="space-y-1.5 text-left">
                <label className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" />
                    <span>{en ? 'Student Full Name' : 'Nama Lengkap Siswa'}</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {en ? 'Verified Account' : 'Akun Terverifikasi'}
                  </span>
                </label>
                <div className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white font-extrabold shadow-xs select-none">
                  {userName || (en ? 'AI Navigator Student' : 'Siswa AI Navigator')}
                </div>
              </div>

              {/* Alamat Email Siswa (Terkunci Sesuai Akun Terdaftar) */}
              <div className="space-y-1.5 text-left">
                <label className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{en ? 'Registered Email Address' : 'Alamat Email Terdaftar'}</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {en ? 'Verified Account' : 'Akun Terverifikasi'}
                  </span>
                </label>
                <div className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white font-semibold shadow-xs select-none">
                  {userEmail || 'email@maxy.academy'}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 text-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" />
                  <span>{en ? 'WhatsApp / Phone Number' : 'Nomor WhatsApp / Telepon'}</span>
                </label>
                <input
                  type="tel"
                  required
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] focus:border-[#A94F00] font-bold shadow-xs transition-all placeholder:text-slate-500"
                  placeholder="08123456789"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 text-xs">
                  <Compass className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  <span>{en ? 'Institution / University / Company' : 'Asal Instansi / Universitas / Perusahaan'}</span>
                </label>
                <input
                  type="text"
                  required
                  value={userInstitution}
                  onChange={(e) => setUserInstitution(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] focus:border-[#A94F00] font-bold shadow-xs transition-all placeholder:text-slate-500"
                  placeholder="e.g. Universitas Indonesia / Maxy Academy"
                />
              </div>

              {/* Expiration Notice if expired */}
              {progress.isExpired && (
                <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-500/40 text-blue-900 dark:text-blue-200 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-blue-800 dark:text-blue-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>{en ? 'Module Access Ended (6 Months)' : 'Masa Akses Modul Berakhir (6 Bulan)'}</span>
                  </div>
                  <p className="text-[11px] text-blue-800/90 dark:text-blue-100/90 leading-relaxed">
                    {en
                      ? 'Your official certificate and academic transcript remain valid for life and can be downloaded/printed anytime.'
                      : 'Sertifikat resmi dan transkrip kelulusan Anda tetap berlaku seumur hidup dan dapat diunduh/dicetak kapan saja.'}
                  </p>
                </div>
              )}

              {/* CAAI (capstone) certificate prerequisites */}
              {certType === 'capstone' && (
                <div className="space-y-2.5 pt-2">
                  <span className="font-black text-slate-500 dark:text-slate-400 text-[10.5px] uppercase tracking-wider block">
                    {en ? 'CAAI Certificate Requirements:' : 'Syarat Sertifikat CAAI:'}
                  </span>

                  {/* Mentor Requirement */}
                  {hasMentor ? (
                    <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-300 text-xs flex items-center justify-between shadow-xs">
                      <div>
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-extrabold block uppercase tracking-wider">{en ? 'Assigned Mentor:' : 'Mentor Ditugaskan:'}</span>
                        <span className="font-black text-emerald-950 dark:text-white text-xs">{progress.assignedMentorName}</span>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </div>
                  ) : (
                    <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-300 text-xs space-y-1 shadow-xs">
                      <div className="font-black flex items-center gap-1.5 text-amber-800 dark:text-amber-400">
                        <Lock className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                        <span>{en ? 'Mentor Not Assigned Yet' : 'Mentor Belum Ditugaskan'}</span>
                      </div>
                      <p className="text-[10.5px] text-amber-800/90 dark:text-amber-200/90 leading-relaxed font-medium">
                        {en
                          ? 'Mentor assignment by Admin/Mentor is required for issuing the Tier 2 VIP Master certificate.'
                          : 'Penugasan mentor oleh Admin/Mentor diperlukan untuk penerbitan sertifikat Tier 2 VIP Master.'}
                      </p>
                    </div>
                  )}

                  {/* Capstone & Mentor Requirement (Only for CAAI Capstone Cert) */}
                  {certType === 'capstone' && (
                    hasCapstone ? (
                      <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 text-indigo-950 dark:text-indigo-300 text-xs space-y-1.5 shadow-xs">
                        <div className="flex items-center justify-between">
                          <div className="overflow-hidden">
                            <span className="text-[10px] text-indigo-700 dark:text-indigo-400 font-extrabold block uppercase tracking-wider">{en ? 'Capstone Project Title:' : 'Judul Capstone Project:'}</span>
                            <span className="font-black text-indigo-950 dark:text-white text-xs truncate max-w-[260px] block">
                              {actualCapstoneTitle || (en ? 'Not filled' : 'Belum Diisi')}
                            </span>
                          </div>
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        </div>
                        {onOpenCapstone && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenCapstone();
                            }}
                            className="text-[10.5px] text-amber-700 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-300 font-extrabold underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <FileText className="w-3 h-3" />
                            <span>{en ? 'View / Edit Capstone Title & Link' : 'Lihat / Edit Judul & Link Capstone'}</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-300 text-xs space-y-2 shadow-xs">
                        <div className="font-black flex items-center gap-1.5 text-amber-800 dark:text-amber-400">
                          <FileText className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                          <span>{en ? 'Capstone Project Not Submitted' : 'Capstone Project Belum Dikumpulkan'}</span>
                        </div>
                        <p className="text-[10.5px] text-amber-800/90 dark:text-amber-200/90 leading-relaxed font-medium">
                          {en
                            ? 'Please provide your Capstone Project Title & Link as a requirement for CAAI Level 1 certification.'
                            : 'Silakan lengkapi Judul & Link Capstone Project Anda sebagai syarat sertifikasi CAAI Level 1.'}
                        </p>
                        {onOpenCapstone && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenCapstone();
                            }}
                            className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all cursor-pointer shadow-md"
                          >
                            {en ? 'Open Capstone Project Form' : 'Isi Form Capstone Project'}
                          </button>
                        )}
                      </div>
                    )
                  )}

                  {/* Mentor Approval Status Requirement (Only for CAAI Capstone Cert) */}
                  {certType === 'capstone' && (
                    <div className={`p-3 rounded-2xl border text-xs flex items-center justify-between shadow-xs ${progress.capstoneStatus === 'approved'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-300'
                      : progress.capstoneStatus === 'revision'
                        ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-500/30 text-rose-950 dark:text-rose-300'
                        : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-300'
                      }`}>
                      <div>
                        <span className={`text-[10px] font-extrabold block uppercase tracking-wider ${progress.capstoneStatus === 'approved'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : progress.capstoneStatus === 'revision'
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-amber-700 dark:text-amber-400'
                          }`}>
                          {en ? 'CAAI Certification Approval Status:' : 'Status Approval Sertifikasi CAAI :'}
                        </span>
                        <span className="font-black text-slate-900 dark:text-white text-xs block">
                          {progress.capstoneStatus === 'approved'
                            ? `${en ? 'Mentor Approved' : 'Disetujui Mentor (Approved)'} ${progress.capstoneScore ? `• ${en ? 'Score:' : 'Skor:'} ${progress.capstoneScore}/100` : ''}`
                            : progress.capstoneStatus === 'revision'
                              ? (en ? 'Needs Student Revision' : 'Perlu Revisi dari Siswa')
                              : (progress.capstoneStatus === 'in_review'
                                ? (en ? 'Under Mentor Review' : 'Sedang Direview Mentor')
                                : (en ? 'Awaiting Mentor Approval' : 'Menunggu Approval Mentor'))}
                        </span>
                        {progress.capstoneStatus !== 'approved' && (
                          <p className="text-[10.5px] text-amber-800/90 dark:text-amber-200/90 mt-0.5 font-medium leading-relaxed">
                            {progress.capstoneStatus === 'revision'
                              ? (en
                                ? `Revision Notes: "${progress.capstoneNotes || 'Update your project link'}". Please revise via the Capstone form.`
                                : `Catatan Revisi: "${progress.capstoneNotes || 'Perbaiki link proyek'}". Silakan perbaiki melalui form Capstone.`)
                              : (en
                                ? 'Waiting for mentor approval confirmation so the official CAAI Certificate can be issued.'
                                : 'Menunggu konfirmasi approval dari mentor agar Sertifikat Resmi CAAI dapat diterbitkan.')}
                          </p>
                        )}
                      </div>
                      {progress.capstoneStatus === 'approved' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      )}
                    </div>
                  )}
                </div>
              )}

              {verifyError && (
                <div role="alert" className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/40 text-[#B42335] dark:text-[#FDA4AF] text-xs font-semibold flex items-start gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{verifyError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isIssuing || (certType === 'capstone' && progress.capstoneStatus !== 'approved')}
                className={`w-full py-3.5 rounded-2xl font-black text-xs sm:text-sm shadow-lg transition-all flex items-center justify-center gap-2 mt-3 ${certType === 'capstone' && progress.capstoneStatus !== 'approved'
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed border border-slate-300 dark:border-slate-700'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md cursor-pointer'
                  }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {isIssuing
                    ? (en ? 'Loading UUID...' : 'Memuat UUID...')
                    : certType === 'capstone' && progress.capstoneStatus !== 'approved'
                      ? (en ? 'Awaiting Mentor Capstone Approval' : 'Menunggu Approval Capstone dari Mentor')
                      : (en ? 'Issue Certificate & Transcript' : 'Terbitkan Certificate & Transkrip')}
                </span>
              </button>
            </form>
          </div>
        ) : (
          /* Official Certificate & Transcript View */
          <div className="space-y-5">
            {/* Action Bar (Flex layout with zero overlap + ID/EN Certificate Version Switcher) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7DEE7] dark:border-[#344154] pb-4">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-[#13734D] dark:text-[#64D6A1] border border-emerald-200 dark:border-emerald-500/40 text-[11px] font-bold inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" />
                  <span>{certEn ? 'Verified Certificate' : 'Sertifikat Terverifikasi'}</span>
                </span>

                {/* Certificate Language Version Selector (Indonesia vs English) */}
                <div
                  role="group"
                  aria-label={en ? 'Certificate language version' : 'Pilihan bahasa sertifikat'}
                  className="inline-flex items-center p-1 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D]"
                >
                  <span className="px-2 text-[11px] font-semibold text-[#475569] dark:text-[#C0CAD8] inline-flex items-center gap-1">
                    <Languages className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
                    <span className="hidden sm:inline">{en ? 'Version:' : 'Versi:'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setCertLang('id')}
                    aria-pressed={certLang === 'id'}
                    data-testid="cert-lang-id"
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] ${
                      certLang === 'id'
                        ? 'bg-[#FFB034] text-[#17212F]'
                        : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                    }`}
                  >
                    Indonesia
                  </button>
                  <button
                    type="button"
                    onClick={() => setCertLang('en')}
                    aria-pressed={certLang === 'en'}
                    data-testid="cert-lang-en"
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] ${
                      certLang === 'en'
                        ? 'bg-[#FFB034] text-[#17212F]'
                        : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5 ml-auto">
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  disabled={isDownloading || isIssuing || (isCapstone && isTranslatingCapstone)}
                  className="min-h-[44px] px-4 sm:px-5 py-2.5 bg-[#FFB034] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#17212F] font-extrabold text-xs sm:text-sm rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
                >
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none shrink-0" />
                  ) : (
                    <Download className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {isDownloading
                      ? (certEn ? 'Generating Full PDF…' : 'Menyiapkan PDF…')
                      : (certEn
                          ? `Download Certificate PDF (${totalPages} Official ${totalPages === 1 ? 'Page' : 'Pages'})`
                          : `Unduh Sertifikat PDF (${totalPages} Halaman Resmi)`)}
                  </span>
                </button>

                <button
                  type="button"
                  aria-label={en ? 'Close certificate modal' : 'Tutup modal sertifikat'}
                  onClick={onClose}
                  className="min-h-[44px] min-w-[44px] p-2.5 flex items-center justify-center text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] border border-[#D7DEE7] dark:border-[#344154] transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Page Tabs Switcher (Only displayed when multiple pages / transcript pages exist) */}
            {showTranscriptPages && (
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setActivePageTab(1)}
                  className={`flex-1 min-w-[130px] py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activePageTab === 1
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-900'
                    }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>{certEn ? 'Page 1: Certificate' : 'Hal 1: Sertifikat'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActivePageTab(2)}
                  className={`flex-1 min-w-[130px] py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activePageTab === 2
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-900'
                    }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{certEn ? 'Page 2: Transcript (1-10)' : 'Hal 2: Transkrip (1-10)'}</span>
                </button>
                {part2Modules.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActivePageTab(3)}
                    className={`flex-1 min-w-[130px] py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activePageTab === 3
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-900'
                      }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{certEn ? `Page 3: Transcript (11-${displayModules.length})` : `Hal 3: Transkrip (11-${displayModules.length})`}</span>
                  </button>
                )}
                {part3Modules.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActivePageTab(4)}
                    className={`flex-1 min-w-[130px] py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${activePageTab === 4
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-900'
                      }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{certEn ? `Page 4: Transcript (21-${displayModules.length})` : `Hal 4: Transkrip (21-${displayModules.length})`}</span>
                  </button>
                )}
              </div>
            )}

            <div id="printable-certificate-area" ref={previewAreaRef} className="w-full space-y-6 relative">

              {/* HALAMAN 1: SERTIFIKAT */}
              {(activePageTab === 1 || isDownloading || !showTranscriptPages) && (
                <div
                  ref={page1Ref}
                  className="relative w-full rounded-xl overflow-hidden shadow-md border border-slate-300 dark:border-slate-700"
                  style={{ display: activePageTab === 1 || isDownloading ? 'block' : 'none', aspectRatio: '850 / 600' }}
                >
                  <div
                    className="cert-scaler absolute top-0 left-0"
                    style={{
                      width: '850px',
                      height: '600px',
                      transformOrigin: 'top left',
                      transform: `scale(${certWidth / 850})`
                    }}
                  >
                    <div
                      data-cert-bg
                      className="relative w-full h-full bg-white overflow-hidden select-none"
                    >
                      <img
                        src={baseTemplateImage}
                        alt="Certificate Base Template"
                        loading="eager"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />

                      {/* Main Centered Certificate Content (Exact Canva Layout, Fonts, Sizes & Colors) */}
                      {isCapstone ? (
                        /* CAAI Certificate (Capstone): Exact 1:1 Canva Spec over CAII Template.png */
                        <>
                          {/* 1. CERTIFIED: Droid Serif 66 Bold Uppercase Gradient */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10"
                            style={{ top: '78px' }}
                          >
                            <svg
                              width="520"
                              height="74"
                              viewBox="0 0 520 74"
                              style={{ display: 'block', overflow: 'visible' }}
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient id={headingGradId} x1="10%" y1="0%" x2="90%" y2="0%">
                                  <stop offset="0%" stopColor="#97c4ff" />
                                  <stop offset="52%" stopColor="#297ee2" />
                                  <stop offset="100%" stopColor="#023b7c" />
                                </linearGradient>
                              </defs>
                              <text
                                x="260"
                                y="61"
                                textAnchor="middle"
                                fill={`url(#${headingGradId})`}
                                fontFamily="'Droid Serif', Georgia, serif"
                                fontSize={certEn ? '66' : '54'}
                                fontWeight="700"
                                letterSpacing="1"
                              >
                                {certEn ? 'CERTIFIED' : 'TERSERTIFIKASI'}
                              </text>
                            </svg>
                          </div>

                          {/* 2. Applied AI CAAI™ Level 1: Garet 20.2 Regular + Flanking Lines */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 flex items-center justify-center"
                            style={{
                              top: '162px',
                              width: '660px',
                              gap: '14px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            <div style={{ width: '84px', height: '1px', backgroundColor: '#9ab9e8', flexShrink: 0 }} />
                            <div
                              style={{
                                fontSize: '20.2px',
                                fontWeight: 400,
                                WebkitTextStroke: '0.25px #1c54b5',
                                color: '#1c54b5',
                                lineHeight: 1.2,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {certEn ? 'Applied AI CAAI™ Level 1' : 'AI Terapan CAAI™ Level 1'}
                            </div>
                            <div style={{ width: '84px', height: '1px', backgroundColor: '#9ab9e8', flexShrink: 0 }} />
                          </div>

                          {/* 3. This certification is proudly awarded to: Garet 15 Regular Black */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 text-center whitespace-nowrap"
                            style={{
                              top: '202px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                              fontSize: '15px',
                              fontWeight: 400,
                              WebkitTextStroke: '0.2px #000000',
                              color: '#000000',
                              lineHeight: 1.25,
                            }}
                          >
                            {certEn
                              ? 'This certification is proudly awarded to'
                              : 'Sertifikasi ini dengan bangga dianugerahkan kepada'}
                          </div>

                          {/* 4. Recipient Name: Garet 33 Bold Navy (#0d45a2), Single-Line Auto-Fit + Underline */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 flex items-end justify-center"
                            style={{
                              top: '228px',
                              height: '39px',
                              width: `${MAX_NAME_WIDTH_PX}px`,
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            <span
                              ref={recipientNameRef}
                              style={{
                                display: 'inline-block',
                                fontSize: `${nameFontSize}px`,
                                fontWeight: 700,
                                WebkitTextStroke: `${recipientStrokePx}px #0d45a2`,
                                color: '#0d45a2',
                                lineHeight: 1.15,
                                whiteSpace: 'nowrap',
                                transform: nameScaleX < 1 ? `scaleX(${nameScaleX})` : 'none',
                                transformOrigin: 'center bottom',
                              }}
                            >
                              {recipientDisplayName}
                            </span>
                          </div>
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10"
                            style={{
                              top: '269px',
                              width: '533px',
                              height: '1.2px',
                              backgroundColor: '#b8c7e6',
                            }}
                          />

                          {/* 5. 2-Line Recognition & Score Intro: Garet 13 Regular Black */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 text-center whitespace-nowrap"
                            style={{
                              top: '280px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                              fontSize: '13px',
                              fontWeight: 400,
                              WebkitTextStroke: '0.2px #000000',
                              color: '#000000',
                              lineHeight: 1.42,
                            }}
                          >
                            <div>
                              {certEn
                                ? 'in recognition of successfully completing the AI capstone Project'
                                : 'sebagai pengakuan atas keberhasilan menyelesaikan Proyek Capstone AI'}
                            </div>
                            <div>
                              {certEn ? 'by MAXY Academy with score:' : 'oleh MAXY Academy dengan nilai:'}
                            </div>
                          </div>

                          {/* 6. Score Value: Garet 24.4 Bold Navy */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 text-center whitespace-nowrap"
                            style={{
                              top: '318px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                              fontSize: '24.4px',
                              fontWeight: 700,
                              WebkitTextStroke: '0.7px #0d45a2',
                              color: '#0d45a2',
                              lineHeight: 1.15,
                            }}
                          >
                            {capstoneScoreValue !== null ? capstoneScoreValue : '-'}
                          </div>

                          {/* 7. Bilingual Capstone Block: Original language Bold on top, (Capstone: Translation) Smaller Italic below */}
                          {capstoneTitle && (
                            <div
                              className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 text-center"
                              style={{
                                top: '347px',
                                width: '680px',
                                fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                                lineHeight: 1.28,
                                wordBreak: 'break-word',
                              }}
                            >
                              <div
                                style={{
                                  fontSize: capstonePrimaryText.length > 56 ? '11.5px' : '13px',
                                  fontWeight: 700,
                                  WebkitTextStroke: '0.45px #0d45a2',
                                  color: '#0d45a2',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                Capstone: {capstonePrimaryText}
                              </div>
                              {capstoneTranslatedText && (
                                <div
                                  style={{
                                    fontSize: capstoneTranslatedText.length > 58 ? '9.5px' : '10.4px',
                                    fontWeight: 400,
                                    fontStyle: 'italic',
                                    WebkitTextStroke: '0.18px #1c54b5',
                                    color: '#1c54b5',
                                    marginTop: '1px',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  (Capstone: {capstoneTranslatedText})
                                </div>
                              )}
                            </div>
                          )}
                        </>
                      ) : (
                        /* Certificate of Completion: Exact 1:1 Canva Coordinates, Fonts, Sizes & Colors */
                        <>
                          {/* 1. CERTIFICATE: Droid Serif 66 Bold Uppercase Gradient */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10"
                            style={{ top: '112px' }}
                          >
                            <svg
                              width="560"
                              height="76"
                              viewBox="0 0 560 76"
                              style={{ display: 'block', overflow: 'visible' }}
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient id={headingGradId} x1="6%" y1="0%" x2="94%" y2="0%">
                                  <stop offset="0%" stopColor="#97c4ff" />
                                  <stop offset="52%" stopColor="#297ee2" />
                                  <stop offset="100%" stopColor="#023b7c" />
                                </linearGradient>
                              </defs>
                              <text
                                x="280"
                                y="63"
                                textAnchor="middle"
                                fill={`url(#${headingGradId})`}
                                fontFamily="'Droid Serif', Georgia, serif"
                                fontSize={certEn ? '66' : '62'}
                                fontWeight="700"
                                letterSpacing="1.2"
                              >
                                {certEn ? 'CERTIFICATE' : 'SERTIFIKAT'}
                              </text>
                            </svg>
                          </div>

                          {/* 2. Of Completion AI Navigator Maxy Academy: Garet 20.2 Regular + Flanking Lines */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 flex items-center justify-center"
                            style={{
                              top: '207px',
                              width: '660px',
                              gap: '14px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            <div style={{ width: '84px', height: '1px', backgroundColor: '#9ab9e8', flexShrink: 0 }} />
                            <div
                              style={{
                                fontSize: certEn ? '20.2px' : '19.4px',
                                fontWeight: 400,
                                WebkitTextStroke: '0.25px #1c54b5',
                                color: '#1c54b5',
                                lineHeight: 1.2,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {certEn
                                ? 'Of Completion AI Navigator Maxy Academy'
                                : 'Penyelesaian AI Navigator Maxy Academy'}
                            </div>
                            <div style={{ width: '84px', height: '1px', backgroundColor: '#9ab9e8', flexShrink: 0 }} />
                          </div>

                          {/* 3. This certificate is proudly presented to:: Garet 15 Regular Black */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 text-center whitespace-nowrap"
                            style={{
                              top: '248px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                              fontSize: '15px',
                              fontWeight: 400,
                              WebkitTextStroke: '0.2px #000000',
                              color: '#000000',
                              lineHeight: 1.25,
                            }}
                          >
                            {certEn
                              ? 'This certificate is proudly presented to:'
                              : 'Sertifikat ini dengan bangga diberikan kepada:'}
                          </div>

                          {/* 4. Recipient Name: Garet 33 Bold Navy (#0d45a2), Single-Line Auto-Fit + Underline at y=336 */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 flex items-end justify-center"
                            style={{
                              top: '285px',
                              height: '40px',
                              width: `${MAX_NAME_WIDTH_PX}px`,
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            <span
                              ref={recipientNameRef}
                              style={{
                                display: 'inline-block',
                                fontSize: `${nameFontSize}px`,
                                fontWeight: 700,
                                WebkitTextStroke: `${recipientStrokePx}px #0d45a2`,
                                color: '#0d45a2',
                                lineHeight: 1.18,
                                whiteSpace: 'nowrap',
                                transform: nameScaleX < 1 ? `scaleX(${nameScaleX})` : 'none',
                                transformOrigin: 'center bottom',
                              }}
                            >
                              {recipientDisplayName}
                            </span>
                          </div>
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10"
                            style={{
                              top: '336px',
                              width: '530px',
                              height: '1.2px',
                              backgroundColor: '#ccc6e8',
                            }}
                          />

                          {/* 5. Successfully completed the AI Navigator by Maxy Academy: Garet 13 Regular Black */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-10 text-center whitespace-nowrap"
                            style={{
                              top: '352px',
                              fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                              fontSize: '13px',
                              fontWeight: 400,
                              WebkitTextStroke: '0.2px #000000',
                              color: '#000000',
                              lineHeight: 1.25,
                            }}
                          >
                            {certEn
                              ? 'Successfully completed the AI Navigator by Maxy Academy'
                              : 'Telah berhasil menyelesaikan program AI Navigator oleh Maxy Academy'}
                          </div>
                        </>
                      )}

                      {/* Bottom-Left: Issue Date above Baked Signature (Garet 10.4 Bold on CAAI, 14 Bold on Completion) */}
                      <div
                        className="absolute pointer-events-none z-10 text-center whitespace-nowrap"
                        style={{
                          left: isCapstone ? '31.3%' : '29.93%',
                          top: isCapstone ? '395px' : '403px',
                          transform: 'translateX(-50%)',
                          fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                          fontSize: isCapstone ? '10.4px' : '14px',
                          fontWeight: 700,
                          WebkitTextStroke: isCapstone ? '0.38px #1c4fa8' : '0.45px #1c4fa8',
                          color: '#1c4fa8',
                          lineHeight: 1.2,
                        }}
                      >
                        {certIssueDateStr}
                      </div>

                      {/* Bottom-Left: Signatory Title below Baked "Andy Febrico Bintoro, S.Kom, BCL, M.B.A." */}
                      <div
                        className="absolute pointer-events-none z-10 text-center whitespace-nowrap"
                        style={{
                          left: isCapstone ? '31.3%' : '29.93%',
                          top: isCapstone ? '515px' : '536px',
                          transform: 'translateX(-50%)',
                          fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                          fontSize: isCapstone ? '10.8px' : '12.5px',
                          fontWeight: 700,
                          WebkitTextStroke: isCapstone ? '0.38px #000000' : '0.45px #000000',
                          color: '#000000',
                          lineHeight: 1.35,
                        }}
                      >
                        <div>Head of Institutional Learning</div>
                        <div>&amp; Technology Strategy</div>
                      </div>

                      {/* Bottom: Certificate UUID (Bottom-Left on CAAI, Bottom-Center-Right on Completion per Canva) */}
                      {displayUuidLine && (
                        <div
                          className="absolute pointer-events-none z-10 whitespace-nowrap"
                          style={{
                            left: isCapstone ? '32px' : '439px',
                            top: '568px',
                            fontFamily: "'Garet', 'Plus Jakarta Sans', sans-serif",
                            fontSize: '12px',
                            fontWeight: 400,
                            WebkitTextStroke: '0.2px #000000',
                            color: '#000000',
                            lineHeight: 1.2,
                          }}
                        >
                          {displayUuidLine}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* HALAMAN 2: TRANSKRIP PART 1 (FULL-WIDTH 1-COLUMN TABLE) */}
              {showTranscriptPages && (activePageTab === 2 || isDownloading) && (
                <div
                  ref={page2Ref}
                  className="relative w-full rounded-xl overflow-hidden shadow-md border border-slate-300 dark:border-slate-700"
                  style={{ display: activePageTab === 2 || isDownloading ? 'block' : 'none', aspectRatio: '850 / 600', backgroundColor: '#ffffff' }}
                >
                  <div
                    className="cert-scaler absolute top-0 left-0"
                    style={{
                      width: '850px',
                      height: '600px',
                      transformOrigin: 'top left',
                      transform: `scale(${certWidth / 850})`
                    }}
                  >
                    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '16px 20px' }}>
                      {/* Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: '2px solid #1e3a5f', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1, paddingRight: '12px' }}>
                          <img
                            src="https://cms.maxy.academy/uploads/LogoMaxyBgWhite.png"
                            crossOrigin="anonymous"
                            alt="Maxy Academy Logo"
                            style={{ height: '26px', width: 'auto', objectFit: 'contain' }}
                          />
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: 900, color: '#1e3a5f', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              {certEn ? 'Learning Curriculum Transcript (Part 1)' : 'Transkrip Kurikulum Modul Pembelajaran (Bagian 1)'}
                            </div>
                            <div style={{ fontSize: '10.5px', color: '#475569', marginTop: '1px', fontWeight: 600 }}>
                              {certEn
                                ? `Official Attachment of Certificate of Completion - AI Navigator (${hasTier2 ? 'Tier 2 VIP Master' : 'Tier 1 Self-Paced Basic'})`
                                : `Lampiran Resmi Certificate of Completion - AI Navigator (${hasTier2 ? 'Tier 2 VIP Master' : 'Tier 1 Self-Paced Basic'})`}
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0, maxWidth: '290px' }}>
                          <div style={{ fontSize: recipientDisplayName.length > 48 ? '9px' : recipientDisplayName.length > 34 ? '10.5px' : '12px', fontWeight: 900, color: '#1e3a5f', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName || (certEn ? 'AI Navigator Student' : 'Siswa AI Navigator')}</div>
                          <div style={{ fontSize: '10px', color: '#475569', fontFamily: 'monospace', fontWeight: 700 }}>{certNumber || 'No. 0255/AIN/NAV/2026'}</div>
                        </div>
                      </div>

                      {/* Full-Width 1-Column Table Part 1 */}
                      <div style={{ border: '1.5px solid #cbd5e1', borderRadius: '8px', overflow: 'hidden', flex: 1, minHeight: 0 }}>
                        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                          <thead>
                            <tr style={{ backgroundColor: '#1e3a5f', color: '#ffffff', fontSize: '12.5px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '42px', borderRight: '1px solid #2d4a6f' }}>No</th>
                              <th style={{ padding: '6px 10px' }}>{certEn ? 'Module Title & Topic Description' : 'Judul Modul Pembelajaran & Deskripsi Materi'}</th>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '70px', borderLeft: '1px solid #2d4a6f' }}>{certEn ? 'Weight' : 'Bobot'}</th>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '80px', borderLeft: '1px solid #2d4a6f' }}>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {part1Modules.map((m, idx) => renderModuleRow(m, idx + 1, idx))}
                          </tbody>
                        </table>
                      </div>

                      {/* Footer Part 1 (or Summary if Tier 1 10 modules) */}
                      {part2Modules.length > 0 ? (
                        <div style={{ paddingTop: '6px', marginTop: '6px', borderTop: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '10px', color: '#475569' }}>
                          <span>{certEn ? `Page 2 of ${totalPages} • AI Navigator Curriculum Transcript` : `Halaman 2 dari ${totalPages} • Transkrip Kurikulum Modul Pembelajaran AI Navigator`}</span>
                          <span style={{ fontFamily: 'monospace', color: '#1e3a5f', fontWeight: 800 }}>UUID: {certUuid || (progress as any)?.certUuid || (isIssuing ? (certEn ? 'Loading...' : 'Memuat...') : '-')}</span>
                        </div>
                      ) : (
                        <div style={{ paddingTop: '6px', marginTop: '6px', borderTop: '2px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ fontSize: '10.5px', color: '#334155', lineHeight: 1.4 }}>
                            <div>* {certEn ? 'Total Credit Hours:' : 'Total Beban Belajar:'} <strong style={{ color: '#1e3a5f', fontSize: '11px' }}>{completedCredits} {certEn ? 'Credits' : 'JP'}</strong> ({certEn ? '1 Credit = 45 minutes structured learning & assessment' : '1 JP = 45 menit pembelajaran terstruktur & evaluasi'}).</div>
                            <div>* {certEn ? 'Completion Status:' : 'Status Kelulusan:'} <strong style={{ color: '#0f172a' }}>{certEn ? '100% VERIFIED PASS' : '100% LULUS TERVERIFIKASI'}</strong>.</div>
                            <div>* {certEn ? 'Validity Period:' : 'Masa Berlaku:'} <strong style={{ color: '#1e3a5f' }}>{certEn ? `2 Years (until ${validUntilStr})` : `2 Tahun (s.d. ${validUntilStr})`}</strong>.</div>
                            <div>* {certEn ? 'Verify Authenticity:' : 'Verifikasi Keaslian:'} <strong style={{ color: '#1e3a5f' }}>https://maxy.academy/verifier</strong></div>
                          </div>
                          <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#1e3a5f', fontWeight: 900 }}>UUID: {certUuid ? certUuid.replace(/^UUID:\s*/i, '') : ((progress as any)?.certUuid ? (progress as any).certUuid.replace(/^UUID:\s*/i, '') : (isIssuing ? (certEn ? 'Loading...' : 'Memuat...') : '-'))}</div>
                            <div style={{ fontSize: '10.5px', color: '#b45309', fontWeight: 800, marginTop: '1px' }}>Maxy Academy - Executive Education Board</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* HALAMAN 3: TRANSKRIP PART 2 (FULL-WIDTH 1-COLUMN TABLE) */}
              {showTranscriptPages && part2Modules.length > 0 && (activePageTab === 3 || isDownloading) && (
                <div
                  ref={page3Ref}
                  className="relative w-full rounded-xl overflow-hidden shadow-md border border-slate-300 dark:border-slate-700"
                  style={{ display: activePageTab === 3 || isDownloading ? 'block' : 'none', aspectRatio: '850 / 600', backgroundColor: '#ffffff' }}
                >
                  <div
                    className="cert-scaler absolute top-0 left-0"
                    style={{
                      width: '850px',
                      height: '600px',
                      transformOrigin: 'top left',
                      transform: `scale(${certWidth / 850})`
                    }}
                  >
                    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '16px 20px' }}>
                      {/* Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: '2px solid #1e3a5f', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1, paddingRight: '12px' }}>
                          <img
                            src="https://cms.maxy.academy/uploads/LogoMaxyBgWhite.png"
                            crossOrigin="anonymous"
                            alt="Maxy Academy Logo"
                            style={{ height: '26px', width: 'auto', objectFit: 'contain' }}
                          />
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: 900, color: '#1e3a5f', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              {certEn ? 'Learning Curriculum Transcript (Part 2)' : 'Transkrip Kurikulum Modul Pembelajaran (Bagian 2)'}
                            </div>
                            <div style={{ fontSize: '10.5px', color: '#475569', marginTop: '1px', fontWeight: 600 }}>
                              {certEn
                                ? `Official Attachment of Certificate of Completion - AI Navigator (${hasTier2 ? 'Tier 2 VIP Master' : 'Tier 1 Self-Paced Basic'})`
                                : `Lampiran Resmi Certificate of Completion - AI Navigator (${hasTier2 ? 'Tier 2 VIP Master' : 'Tier 1 Self-Paced Basic'})`}
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0, maxWidth: '290px' }}>
                          <div style={{ fontSize: recipientDisplayName.length > 48 ? '9px' : recipientDisplayName.length > 34 ? '10.5px' : '12px', fontWeight: 900, color: '#1e3a5f', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName || (certEn ? 'AI Navigator Student' : 'Siswa AI Navigator')}</div>
                          <div style={{ fontSize: '10px', color: '#475569', fontFamily: 'monospace', fontWeight: 700 }}>{certNumber || 'No. 0255/AIN/NAV/2026'}</div>
                        </div>
                      </div>

                      {/* Full-Width 1-Column Table Part 2 */}
                      <div style={{ border: '1.5px solid #cbd5e1', borderRadius: '8px', overflow: 'hidden', flex: 1, minHeight: 0 }}>
                        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                          <thead>
                            <tr style={{ backgroundColor: '#1e3a5f', color: '#ffffff', fontSize: '12.5px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '42px', borderRight: '1px solid #2d4a6f' }}>No</th>
                              <th style={{ padding: '6px 10px' }}>{certEn ? 'Module Title & Topic Description' : 'Judul Modul Pembelajaran & Deskripsi Materi'}</th>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '70px', borderLeft: '1px solid #2d4a6f' }}>{certEn ? 'Weight' : 'Bobot'}</th>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '80px', borderLeft: '1px solid #2d4a6f' }}>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {part2Modules.map((m, idx) => renderModuleRow(m, part1Modules.length + idx + 1, idx))}
                          </tbody>
                        </table>
                      </div>

                      {/* Footer Part 2 or Summary */}
                      {part3Modules.length > 0 ? (
                        <div style={{ paddingTop: '6px', marginTop: '6px', borderTop: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '10px', color: '#475569' }}>
                          <span>{certEn ? `Page 3 of ${totalPages} • AI Navigator Curriculum Transcript` : `Halaman 3 dari ${totalPages} • Transkrip Kurikulum Modul Pembelajaran AI Navigator`}</span>
                          <span style={{ fontFamily: 'monospace', color: '#1e3a5f', fontWeight: 800 }}>UUID: {certUuid || (progress as any)?.certUuid || (isIssuing ? (certEn ? 'Loading...' : 'Memuat...') : '-')}</span>
                        </div>
                      ) : (
                        <div style={{ paddingTop: '6px', marginTop: '6px', borderTop: '2px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ fontSize: '10.5px', color: '#334155', lineHeight: 1.4 }}>
                            <div>* {certEn ? 'Total Credit Hours:' : 'Total Beban Belajar:'} <strong style={{ color: '#1e3a5f', fontSize: '11px' }}>{completedCredits} {certEn ? 'Credits' : 'JP'}</strong> ({certEn ? '1 Credit = 45 minutes structured learning & assessment' : '1 JP = 45 menit pembelajaran terstruktur & evaluasi'}).</div>
                            <div>* {certEn ? 'Completion Status:' : 'Status Kelulusan:'} <strong style={{ color: '#0f172a' }}>{certEn ? '100% VERIFIED PASS' : '100% LULUS TERVERIFIKASI'}</strong>.</div>
                            <div>* {certEn ? 'Validity Period:' : 'Masa Berlaku:'} <strong style={{ color: '#1e3a5f' }}>{certEn ? `2 Years (until ${validUntilStr})` : `2 Tahun (s.d. ${validUntilStr})`}</strong>.</div>
                            <div>* {certEn ? 'Verify Authenticity:' : 'Verifikasi Keaslian:'} <strong style={{ color: '#1e3a5f' }}>https://maxy.academy/verifier</strong></div>
                          </div>

                          <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#1e3a5f', fontWeight: 900 }}>UUID: {certUuid ? certUuid.replace(/^UUID:\s*/i, '') : ((progress as any)?.certUuid ? (progress as any).certUuid.replace(/^UUID:\s*/i, '') : (isIssuing ? (certEn ? 'Loading...' : 'Memuat...') : '-'))}</div>
                            <div style={{ fontSize: '10.5px', color: '#b45309', fontWeight: 800, marginTop: '1px' }}>Maxy Academy - Executive Education Board</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* HALAMAN 4: TRANSKRIP PART 3 (IF > 20 MODULES) */}
              {showTranscriptPages && part3Modules.length > 0 && (activePageTab === 4 || isDownloading) && (
                <div
                  ref={page4Ref}
                  className="relative w-full rounded-xl overflow-hidden shadow-md border border-slate-300 dark:border-slate-700"
                  style={{ display: activePageTab === 4 || isDownloading ? 'block' : 'none', aspectRatio: '850 / 600', backgroundColor: '#ffffff' }}
                >
                  <div
                    className="cert-scaler absolute top-0 left-0"
                    style={{
                      width: '850px',
                      height: '600px',
                      transformOrigin: 'top left',
                      transform: `scale(${certWidth / 850})`
                    }}
                  >
                    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '16px 20px' }}>
                      {/* Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: '2px solid #1e3a5f', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1, paddingRight: '12px' }}>
                          <img
                            src="https://cms.maxy.academy/uploads/LogoMaxyBgWhite.png"
                            crossOrigin="anonymous"
                            alt="Maxy Academy Logo"
                            style={{ height: '26px', width: 'auto', objectFit: 'contain' }}
                          />
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: 900, color: '#1e3a5f', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              {en ? 'Learning Curriculum Transcript (Part 3)' : 'Transkrip Kurikulum Modul Pembelajaran (Bagian 3)'}
                            </div>
                            <div style={{ fontSize: '10.5px', color: '#475569', marginTop: '1px', fontWeight: 600 }}>
                              {en
                                ? 'Official Attachment of Certificate of Completion - AI Navigator (Tier 2 VIP Master)'
                                : 'Lampiran Resmi Certificate of Completion - AI Navigator (Tier 2 VIP Master)'}
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0, maxWidth: '290px' }}>
                          <div style={{ fontSize: recipientDisplayName.length > 48 ? '9px' : recipientDisplayName.length > 34 ? '10.5px' : '12px', fontWeight: 900, color: '#1e3a5f', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName || (en ? 'AI Navigator Student' : 'Siswa AI Navigator')}</div>
                          <div style={{ fontSize: '10px', color: '#475569', fontFamily: 'monospace', fontWeight: 700 }}>{certNumber || 'No. 0255/AIN/NAV/2026'}</div>
                        </div>
                      </div>

                      {/* Full-Width 1-Column Table Part 3 */}
                      <div style={{ border: '1.5px solid #cbd5e1', borderRadius: '8px', overflow: 'hidden', flex: 1, minHeight: 0 }}>
                        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                          <thead>
                            <tr style={{ backgroundColor: '#1e3a5f', color: '#ffffff', fontSize: '12.5px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '42px', borderRight: '1px solid #2d4a6f' }}>No</th>
                              <th style={{ padding: '6px 10px' }}>{en ? 'Module Title & Topic Description' : 'Judul Modul Pembelajaran & Deskripsi Materi'}</th>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '70px', borderLeft: '1px solid #2d4a6f' }}>{en ? 'Weight' : 'Bobot'}</th>
                              <th style={{ padding: '6px 8px', textAlign: 'center', width: '80px', borderLeft: '1px solid #2d4a6f' }}>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {part3Modules.map((m, idx) => renderModuleRow(m, part1Modules.length + part2Modules.length + idx + 1, idx))}
                          </tbody>
                        </table>
                      </div>

                      {/* Summary & Legal Verification Footer */}
                      <div style={{ paddingTop: '6px', marginTop: '6px', borderTop: '2px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontSize: '10.5px', color: '#334155', lineHeight: 1.4 }}>
                          <div>* {en ? 'Total Credit Hours:' : 'Total Beban Belajar:'} <strong style={{ color: '#1e3a5f', fontSize: '11px' }}>{completedCredits} {en ? 'Credits' : 'JP'}</strong> ({en ? '1 Credit = 45 minutes structured learning & assessment' : '1 JP = 45 menit pembelajaran terstruktur & evaluasi'}).</div>
                          <div>* {en ? 'Completion Status:' : 'Status Kelulusan:'} <strong style={{ color: '#0f172a' }}>{en ? '100% VERIFIED PASS' : '100% LULUS TERVERIFIKASI'}</strong>.</div>
                          <div>* {en ? 'Validity Period:' : 'Masa Berlaku:'} <strong style={{ color: '#1e3a5f' }}>{en ? `2 Years (until ${validUntilStr})` : `2 Tahun (s.d. ${validUntilStr})`}</strong>.</div>
                          <div>* {en ? 'Verify Authenticity:' : 'Verifikasi Keaslian:'} <strong style={{ color: '#1e3a5f' }}>https://maxy.academy/verifier</strong></div>
                        </div>

                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#1e3a5f', fontWeight: 900 }}>UUID: {certUuid ? certUuid.replace(/^UUID:\s*/i, '') : ((progress as any)?.certUuid ? (progress as any).certUuid.replace(/^UUID:\s*/i, '') : (isIssuing ? (en ? 'Loading...' : 'Memuat...') : '-'))}</div>
                          <div style={{ fontSize: '10.5px', color: '#b45309', fontWeight: 800, marginTop: '1px' }}>Maxy Academy - Executive Education Board</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Verification Link */}
            {(verifyUrl || certUuid) && (
              <div className="text-center pt-2">
                <a
                  href={certUuid ? `https://maxy.academy/verifier?uuid=${certUuid}` : (verifyUrl || 'https://maxy.academy/verifier')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-bold underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{en ? 'Verify Certificate Authenticity at maxy.academy/verifier' : 'Verifikasi Keaslian Sertifikat di maxy.academy/verifier'}</span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const CertificateModal = React.memo(CertificateModalComponent);
