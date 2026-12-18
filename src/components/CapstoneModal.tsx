import React, { useState, useEffect } from 'react';
import { Award, X, Send, Info, CheckCircle2, Link2, FileText, User, Mail, Clock, AlertCircle, BookOpen, Check, ChevronRight, RefreshCw } from 'lucide-react';
import { UserProgress, CapstoneSubmission } from '../types';
import { SectionSyncBadge } from './CloudSyncStatus';
import { CAPSTONE_BANK, CapstoneTopic } from '../data/capstoneBank';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { localizeCapstoneTopic, useContentLocale } from '../i18n/contentRegistry';

export const MAX_CAPSTONE_TITLE_LENGTH = 50;
export const MIN_CAPSTONE_TITLE_LENGTH = 8;

interface CapstoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress?: UserProgress;
  onSubmit?: (submission: CapstoneSubmission) => void;
  onSubmitCapstone?: (submission: CapstoneSubmission) => void;
  initialName?: string;
  initialEmail?: string;
}

const CapstoneModalComponent: React.FC<CapstoneModalProps> = ({
  isOpen,
  onClose,
  progress,
  onSubmit,
  onSubmitCapstone,
  initialName = '',
  initialEmail = '',
}) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const localizedCapstoneBank = React.useMemo(
    () => CAPSTONE_BANK.map((t) => localizeCapstoneTopic(t, language, enBundle)),
    [language, enBundle]
  );
  const submitHandler = onSubmitCapstone || onSubmit || (() => {});
  useEscapeKey(isOpen, onClose);
  const [activeTab, setActiveTab] = useState<'form' | 'history' | 'bank'>('form');
  const [selectedBankTopic, setSelectedBankTopic] = useState<CapstoneTopic | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [capstoneUrl, setCapstoneUrl] = useState('');
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const completedModulesCount = (progress?.completedModules || []).length;
  const isTier2 = Boolean(progress?.hasTier2 || progress?.paidTiers?.includes('tier2') || progress?.userTier === 'tier2');
  const requiredModules = isTier2 ? 20 : 10;
  const isProgress100 = completedModulesCount >= requiredModules;

  // Sync state whenever modal opens or progress changes
  useEffect(() => {
    if (isOpen) {
      setName(
        progress?.capstoneSubmission?.name ||
        progress?.certName ||
        progress?.userName ||
        initialName ||
        ''
      );
      setEmail(
        progress?.capstoneSubmission?.email ||
        progress?.certEmail ||
        progress?.userEmail ||
        initialEmail ||
        ''
      );
      setTitle(
        progress?.capstoneTitle ||
        progress?.capstoneSubmission?.title ||
        (progress as any)?.certTitle ||
        ''
      );
      setCapstoneUrl(
        progress?.capstoneUrl ||
        progress?.capstoneSubmission?.capstoneUrl ||
        ''
      );
      setIsSavedSuccess(false);
      setErrors({});
      setActiveTab('form');
    }
  }, [isOpen, progress, initialName, initialEmail]);

  if (!isOpen) return null;

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const rawStatus = (progress?.capstoneStatus || (progress?.capstoneSubmission ? 'submitted' : 'not_started')).toLowerCase();
  const isApproved = rawStatus === 'approved';
  const isRevision = rawStatus === 'revision' || rawStatus === 'rejected';
  const isInReview = rawStatus === 'in_review' || rawStatus === 'submitted';
  const isSubmitted = isApproved || isRevision || isInReview || !!progress?.capstoneSubmission;
  const score = progress?.capstoneScore ?? (progress?.capstoneSubmission as any)?.score;
  const notes = progress?.capstoneNotes ?? (progress?.capstoneSubmission as any)?.notes;

  const handleSelectBankTopic = (topic: CapstoneTopic) => {
    setSelectedBankTopic(topic);
    setTitle(topic.title);
    setErrors(prev => ({ ...prev, title: '' }));
    setActiveTab('form');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isApproved) {
      onClose();
      return;
    }

    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = en ? 'Full name is required.' : 'Nama lengkap wajib diisi.';
    if (!email.trim()) {
      newErrors.email = en ? 'Email address is required.' : 'Alamat email wajib diisi.';
    } else if (!validateEmail(email.trim())) {
      newErrors.email = en ? 'Invalid email format.' : 'Format email tidak valid.';
    }
    if (!title.trim()) {
      newErrors.title = en ? 'Capstone Project title is required.' : 'Judul Capstone Project wajib diisi.';
    } else if (title.trim().length > MAX_CAPSTONE_TITLE_LENGTH) {
      newErrors.title = en
        ? `Capstone title must be at most ${MAX_CAPSTONE_TITLE_LENGTH} characters (currently ${title.trim().length}).`
        : `Judul Capstone maksimal ${MAX_CAPSTONE_TITLE_LENGTH} karakter (saat ini ${title.trim().length}).`;
    } else if (title.trim().length < MIN_CAPSTONE_TITLE_LENGTH) {
      newErrors.title = en
        ? `Capstone title must be at least ${MIN_CAPSTONE_TITLE_LENGTH} characters.`
        : `Judul Capstone minimal ${MIN_CAPSTONE_TITLE_LENGTH} karakter.`;
    }
    if (!capstoneUrl.trim()) {
      newErrors.capstoneUrl = en
        ? 'Capstone repository or file URL is required.'
        : 'Link URL atau repositori Capstone wajib diisi.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const submission: CapstoneSubmission = {
      name: name.trim(),
      email: email.trim(),
      title: title.trim(),
      capstoneUrl: capstoneUrl.trim(),
      submittedAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    setIsSavedSuccess(true);
    submitHandler(submission);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#17212F]/70 flex p-3 sm:p-4 overflow-y-auto overscroll-contain">
      <div className="relative bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] max-w-2xl w-full p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-lg m-auto text-[#17212F] dark:text-[#F1F5F9]">
        {/* Close Button (Min 44x44px touch target) */}
        <button
          onClick={onClose}
          aria-label={en ? 'Close Capstone Modal' : 'Tutup Modal Capstone'}
          className="absolute top-4 right-4 p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 pt-10 sm:pt-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-800 dark:text-amber-300 text-xs font-extrabold">
            <Award className="w-4 h-4 text-[#A94F00] dark:text-amber-400" />
            <span>{en ? `CAAI Certification & Capstone Project: ${isTier2 ? 'Tier 2 VIP Master' : 'Tier 1 Basic'}` : `Sertifikasi CAAI & Capstone Project: ${isTier2 ? 'Tier 2 VIP Master' : 'Tier 1 Basic'}`}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {en ? 'Submit ' : 'Pengajuan '}<span className="text-[#A94F00] dark:text-[#FFC15C]">Capstone Project</span>
          </h2>

          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-lg mx-auto">
            {en
              ? <>Submit your Capstone Project to earn the title and <strong>Official CAAI Certificate</strong> after mentor review and approval.</>
              : <>Kumpulkan tugas Capstone Project Anda untuk mendapatkan gelar dan <strong>Sertifikat Resmi CAAI </strong> setelah ditinjau dan disetujui oleh Mentor.</>}
          </p>
        </div>

        {/* Status Indicator Banner */}
        <div className={`p-4 rounded-2xl border text-xs space-y-2 transition-all ${
          isApproved
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
            : isRevision
            ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-500/40 text-rose-900 dark:text-rose-200'
            : isInReview
            ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-500/40 text-amber-900 dark:text-amber-200'
            : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
        }`}>
          <div className="flex items-center justify-between font-bold flex-wrap gap-2">
            <span className="flex items-center gap-2 font-bold flex-wrap">
              <span>{en ? 'Capstone Status:' : 'Status Capstone:'}</span>
              <SectionSyncBadge sectionId="capstone" />
            </span>
            {isApproved ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 font-extrabold text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {en ? 'Approved by Mentor' : 'Disetujui Mentor (Approved)'} {score !== undefined && score !== null ? `: ${en ? 'Score' : 'Skor'} ${score}/100` : ''}
              </span>
            ) : isRevision ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 text-rose-800 dark:text-rose-300 border border-rose-500/40 font-extrabold text-[11px]">
                <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                {en ? 'Needs Revision' : 'Perlu Revisi (Revision)'} {score !== undefined && score !== null ? `: ${en ? 'Score' : 'Skor'} ${score}/100` : ''}
              </span>
            ) : isInReview ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/40 font-extrabold text-[11px]">
                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {en ? 'Under Mentor Review' : 'Sedang Direview Mentor'}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-500/15 text-slate-700 dark:text-slate-300 border border-slate-400/50 dark:border-slate-500/40 font-extrabold text-[11px]">
                <AlertCircle className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                {en ? 'Not Submitted Yet' : 'Belum Dikumpulkan'}
              </span>
            )}
          </div>

          <p className="text-[11px] leading-relaxed opacity-90">
            {isApproved
              ? (en
                  ? 'Congratulations! Your Capstone Project has been graded and approved by your Mentor. Title and submission URL are locked for your Official CAAI Certificate.'
                  : 'Selamat! Proyek Capstone Anda telah dinilai dan disetujui resmi oleh Mentor. Judul dan URL pengumpulan telah dikunci untuk penerbitan Sertifikat Resmi CAAI Anda.')
              : isRevision
              ? (en
                  ? 'Your Mentor requested revisions on your project. Please review the notes below, update your project, and resubmit the updated link.'
                  : 'Mentor meminta perbaikan pada proyek Anda. Silakan pelajari catatan revisi di bawah, perbaiki proyek Anda, dan kirimkan kembali pembaruan link proyek.')
              : isInReview
              ? (en
                  ? 'Your project submission has been received and is currently under evaluation by your Mentor.'
                  : 'Tugas proyek Anda telah diterima dan saat ini sedang dalam proses evaluasi oleh Mentor Pembimbing.')
              : (en
                  ? 'Fill in your project title and submission link below. If you do not have a topic yet, pick a case study directly from the Capstone Bank!'
                  : 'Silakan isi judul dan link pengumpulan proyek di bawah. Jika belum memiliki topik sendiri, Anda dapat memilih studi kasus langsung dari Bank Capstone!')}
          </p>

          {/* Mentor Feedback / Notes */}
          {notes && (
            <div className="mt-2.5 p-3 rounded-xl bg-white/80 dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs space-y-1">
              <span className="text-[10.5px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                {en ? 'Mentor Notes & Evaluation:' : 'Catatan & Evaluasi Mentor:'}
              </span>
              <p className="text-xs italic leading-relaxed text-slate-800 dark:text-white/95">"{notes}"</p>
            </div>
          )}
        </div>

        {/* Assigned Mentor Info */}
        {progress?.assignedMentorName && (
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/40 text-indigo-900 dark:text-indigo-200 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-black text-xs">
                {progress.assignedMentorName.charAt(0).toUpperCase()}
              </div>
              <div>
                <span className="text-[9.5px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider block">Mentor Pembimbing</span>
                <span className="font-extrabold text-slate-900 dark:text-white text-xs">{progress.assignedMentorName}</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-400/30 text-[10px] font-bold">
              Mentor Assigned
            </span>
          </div>
        )}

        {/* Navigation Tabs (Form vs Riwayat vs Bank Capstone) */}
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'form'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{en ? 'Submission Form' : 'Formulir Pengajuan'}</span>
          </button>
          
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{en ? 'History & Log' : 'Riwayat & Log'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bank')}
            className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'bank'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>{en ? 'Topic Bank' : 'Bank Topik'}</span>
          </button>
        </div>

        {/* TAB 1: FORM PENGUMPULAN */}
        {activeTab === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs animate-fadeIn">
            {/* Locked Info if Approved */}
            {isApproved && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {en
                    ? 'Capstone submission has been officially approved by your Mentor and locked for certificate issuance.'
                    : 'Pengumpulan Capstone telah disetujui resmi oleh Mentor dan dikunci untuk penerbitan sertifikat.'}
                </span>
              </div>
            )}

            {/* Save confirmation banner */}
            {isSavedSuccess && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {en
                    ? 'Capstone Project submission saved and sent for Mentor verification!'
                    : 'Pengajuan Capstone Project berhasil disimpan dan dikirimkan untuk verifikasi Mentor!'}
                </span>
              </div>
            )}

            {!isProgress100 && !isApproved && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
                  <Info className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="font-extrabold text-slate-900 dark:text-white block text-xs">
                    {en ? 'Early Capstone Submission Available' : 'Pengumpulan Capstone Lebih Awal Tersedia'}
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {en ? (
                      <>You have completed <strong>{completedModulesCount}/{requiredModules} modules</strong>. You can already submit your Capstone Project for mentor review and grading, while certificate printing unlocks after completing all {requiredModules} modules.</>
                    ) : (
                      <>Progres modul Anda saat ini <strong>{completedModulesCount}/{requiredModules} modul</strong>. Anda sudah bisa mengumpulkan Capstone Project sekarang agar ditinjau dan dinilai Mentor di CMS, sedangkan cetak sertifikat tetap dibuka setelah {requiredModules} modul selesai.</>
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Name */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>{en ? 'Student Full Name' : 'Nama Lengkap Siswa'}</span>
                <span className="text-rose-400 font-black">*</span>
              </label>
              <input
                type="text"
                disabled={isApproved}
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors(prev => ({ ...prev, name: '' })); }}
                placeholder={en ? 'Enter your full name for the certificate...' : 'Masukkan nama lengkap untuk sertifikat...'}
                className={`w-full bg-slate-100 dark:bg-slate-950 border rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] font-medium leading-relaxed ${isApproved ? 'opacity-70 cursor-not-allowed bg-slate-200 dark:bg-slate-800' : ''} ${errors.name ? 'border-rose-500 focus:border-rose-400' : 'border-slate-200 dark:border-slate-800 focus:border-amber-500'}`}
              />
              {errors.name && <p className="text-rose-400 text-[10px] font-semibold">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>{en ? 'Registered Email Address' : 'Alamat Email Terdaftar'}</span>
                <span className="text-rose-400 font-black">*</span>
              </label>
              <input
                type="email"
                disabled={isApproved}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: '' })); }}
                placeholder={en ? 'name@email.com' : 'nama@email.com'}
                className={`w-full bg-slate-100 dark:bg-slate-950 border rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] font-medium leading-relaxed ${isApproved ? 'opacity-70 cursor-not-allowed bg-slate-200 dark:bg-slate-800' : ''} ${errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-slate-200 dark:border-slate-800 focus:border-amber-500'}`}
              />
              {errors.email && <p className="text-rose-400 text-[10px] font-semibold">{errors.email}</p>}
            </div>

            {/* Capstone Title */}
            <div className="space-y-1.5 text-left">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>{en ? 'AI Capstone Project Title' : 'Judul Capstone Project AI'}</span>
                  <span className="text-rose-400 font-black">*</span>
                </label>
                {!isApproved && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('bank')}
                    className="text-[10.5px] text-amber-600 dark:text-amber-400 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>{en ? 'Choose from Capstone Bank' : 'Pilih dari Bank Capstone'}</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                maxLength={MAX_CAPSTONE_TITLE_LENGTH}
                disabled={isApproved}
                value={title}
                onChange={(e) => { setTitle(e.target.value); setErrors(prev => ({ ...prev, title: '' })); }}
                placeholder={en ? 'Example: RAG Customer Support Chatbot for E-Commerce' : 'Contoh: Chatbot RAG untuk CS Toko Online'}
                className={`w-full bg-slate-100 dark:bg-slate-950 border rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] font-medium leading-relaxed ${isApproved ? 'opacity-70 cursor-not-allowed bg-slate-200 dark:bg-slate-800' : ''} ${errors.title ? 'border-rose-500 focus:border-rose-400' : 'border-slate-200 dark:border-slate-800 focus:border-amber-500'}`}
              />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {errors.title && <p className="text-rose-600 dark:text-rose-400 text-[10px] font-semibold">{errors.title}</p>}
                </div>
                <span
                  aria-live="polite"
                  className={`shrink-0 text-[10px] font-semibold tabular-nums ${
                    title.length >= MAX_CAPSTONE_TITLE_LENGTH
                      ? 'text-rose-600 dark:text-rose-400'
                      : title.length >= 40
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {title.length}/{MAX_CAPSTONE_TITLE_LENGTH} {en ? 'chars' : 'karakter'}
                </span>
              </div>
            </div>

            {/* Capstone URL / Repository Link */}
            <div className="space-y-1.5 text-left">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{en ? 'Repository / Project File Link' : 'Link Repositori / File Capstone Project'}</span>
                  <span className="text-rose-400 font-black">*</span>
                </label>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">GitHub / Google Drive / Notion / HuggingFace</span>
              </div>
              <input
                type="url"
                disabled={isApproved}
                value={capstoneUrl}
                onChange={(e) => { setCapstoneUrl(e.target.value); setErrors(prev => ({ ...prev, capstoneUrl: '' })); }}
                placeholder={en ? 'Example: https://github.com/username/capstone-project or https://drive.google.com/...' : 'Contoh: https://github.com/username/capstone-project atau https://drive.google.com/...'}
                className={`w-full bg-slate-100 dark:bg-slate-950 border rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] font-medium leading-relaxed resize-none ${isApproved ? 'opacity-70 cursor-not-allowed bg-slate-200 dark:bg-slate-800' : ''} ${errors.capstoneUrl ? 'border-rose-500 focus:border-rose-400' : 'border-slate-200 dark:border-slate-800 focus:border-amber-500'}`}
              />
              {errors.capstoneUrl && <p className="text-rose-400 text-[10px] font-semibold">{errors.capstoneUrl}</p>}
            </div>

            <div className="pt-2">
              {isApproved ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/20 hover:scale-[1.01] transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isProgress100
                      ? (en ? 'Project Approved • Close & Ready to Print Certificate' : 'Proyek Disetujui • Tutup & Siap Cetak Sertifikat')
                      : (en ? `Project Approved • Complete ${requiredModules} Modules to Print Certificate` : `Proyek Disetujui • Selesaikan ${requiredModules} Modul untuk Cetak Sertifikat`)}
                  </span>
                </button>
              ) : (
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isRevision
                      ? (en ? 'Resubmit Revised Capstone' : 'Kirim Ulang Hasil Revisi Capstone')
                      : isSubmitted
                        ? (en ? 'Update & Save Capstone Submission' : 'Perbarui & Simpan Pengajuan Capstone')
                        : (en ? 'Submit Capstone & Request Mentor Approval' : 'Kirim Capstone & Ajukan Approval Mentor')}
                  </span>
                </button>
              )}
            </div>
          </form>
        )}

        {/* TAB 2: RIWAYAT & LOG PENGUMPULAN */}
        {activeTab === 'history' && (
          <div className="space-y-4 animate-fadeIn text-xs">
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                {en ? 'Capstone Evaluation History & Log' : 'Riwayat & Log Evaluasi Capstone'}
              </h4>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">{en ? 'Current Status:' : 'Status Saat Ini:'}</span>
                  <span className={`font-bold ${
                    isApproved ? 'text-emerald-600 dark:text-emerald-400' : isRevision ? 'text-rose-600 dark:text-rose-400' : isInReview ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'
                  }`}>
                    {isApproved
                      ? (en ? 'Mentor Approved' : 'Disetujui Mentor')
                      : isRevision
                        ? (en ? 'Needs Revision' : 'Perlu Revisi')
                        : isInReview
                          ? (en ? 'Under Review' : 'Sedang Direview')
                          : (en ? 'Not Submitted' : 'Belum Dikumpulkan')}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">{en ? 'Project Title:' : 'Judul Proyek:'}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-right max-w-[280px] truncate">
                    {title || (en ? 'Not filled yet' : 'Belum diisi')}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">{en ? 'Repository Link:' : 'Link Repositori:'}</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 text-right max-w-[280px] truncate">
                    {capstoneUrl ? (
                      <a href={capstoneUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-400">
                        {capstoneUrl}
                      </a>
                    ) : (en ? 'Not filled yet' : 'Belum diisi')}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">{en ? 'Assigned Mentor:' : 'Mentor Pembimbing:'}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {progress?.assignedMentorName || (en ? 'Maxy Academy Mentor Team' : 'Tim Mentor Maxy Academy')}
                  </span>
                </div>

                {score !== undefined && score !== null && (
                  <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">{en ? 'Evaluation Score:' : 'Nilai Evaluasi:'}</span>
                    <span className="font-black text-emerald-600 dark:text-emerald-400">
                      {score}/100
                    </span>
                  </div>
                )}

                {notes && (
                  <div className="pt-2">
                    <span className="text-slate-500 dark:text-slate-400 block mb-1">{en ? 'Mentor Notes & Feedback:' : 'Catatan & Feedback Mentor:'}</span>
                    <p className="p-3 rounded-xl bg-slate-200/60 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 italic text-slate-800 dark:text-slate-200">
                      "{notes}"
                    </p>
                  </div>
                )}
              </div>
            </div>

            {isRevision && (
              <button
                type="button"
                onClick={() => setActiveTab('form')}
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{en ? 'Open Form to Resubmit Revision' : 'Buka Formulir untuk Kirim Ulang Revisi'}</span>
              </button>
            )}
          </div>
        )}

        {/* TAB 2: BANK CAPSTONE */}
        {activeTab === 'bank' && (
          <div className="space-y-3.5 animate-fadeIn max-h-[420px] overflow-y-auto pr-1">
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#A94F00] dark:text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed">
                {en ? (
                  <>Not sure where to start? Pick a project idea from the <strong>Capstone Bank</strong> below. All of them are beginner-friendly, need no coding, and use tools you learned in the modules. Click <strong>"Select Topic"</strong> to auto-fill the submission form.</>
                ) : (
                  <>Bingung mau mulai dari mana? Pilih satu ide proyek dari <strong>Bank Capstone</strong> di bawah ini. Semuanya bisa dikerjakan pemula tanpa coding, memakai alat yang sudah Anda pelajari di modul. Klik <strong>"Pilih Topik Ini"</strong> untuk otomatis mengisinya ke formulir pengajuan.</>
                )}
              </p>
            </div>

            <div className="space-y-3">
            {CAPSTONE_BANK.length > 0 && localizedCapstoneBank.map((item) => {
                const isCurrent = title.trim().toLowerCase() === item.title.trim().toLowerCase();
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCurrent
                        ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-500 text-slate-900 dark:text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 text-[10px] font-bold">
                            {item.category}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            item.difficulty === 'Beginner'
                              ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                              : item.difficulty === 'Intermediate'
                              ? 'bg-amber-50 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                              : 'bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300'
                          }`}>
                            {en ? item.difficulty : ({ Beginner: 'Pemula', Intermediate: 'Menengah', Advanced: 'Mahir' } as const)[item.difficulty]}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                          {item.title}
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectBankTopic(item)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black shrink-0 flex items-center gap-1 transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white'
                        }`}
                      >
                        {isCurrent ? <Check className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        <span>{isCurrent ? (en ? 'Selected' : 'Terpilih') : (en ? 'Select Topic' : 'Pilih Topik Ini')}</span>
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] bg-slate-200/50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80">
                      <div>
                        <span className="font-bold text-[#A94F00] dark:text-amber-400 block mb-0.5">
                          {en ? 'What You Will Do:' : 'Yang Akan Anda Kerjakan:'}
                        </span>
                        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-0.5 text-[10.5px]">
                          {item.objectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="font-bold text-cyan-700 dark:text-cyan-400 block mb-0.5">
                          {en ? 'Tools You Will Use:' : 'Alat yang Dipakai:'}
                        </span>
                        <p className="text-slate-600 dark:text-slate-300 text-[10.5px]">
                          {item.recommendedTools.join(', ')}
                        </p>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400 block mt-2 mb-0.5">
                          {en ? 'What You Submit:' : 'Yang Dikumpulkan:'}
                        </span>
                        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-0.5 text-[10.5px]">
                          {item.deliverables.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const CapstoneModal = React.memo(CapstoneModalComponent);
