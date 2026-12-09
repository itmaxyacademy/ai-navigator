import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Code2,
  Eye,
  Send,
  Copy,
  Download,
  Edit3,
  Rocket,
  GitBranch,
  Monitor,
  Smartphone,
  RotateCcw,
  Check,
  X,
  Folder,
  LayoutGrid,
  ArrowLeft,
} from 'lucide-react';
import { ReplicaModalShell } from './ReplicaModalShell';
import { useReplicaToast } from './simulators/useReplicaToast';
import { useContentLocale } from '../i18n/contentRegistry';

interface GalleryApp {
  id: string;
  name: string;
  desc: string;
  code: string;
  previewHeading: string;
}

const getGalleryApps = (en: boolean): GalleryApp[] =>
  en
    ? [
        {
          id: 'gal-quiz',
          name: 'AI Quiz Multiverse',
          desc: 'Interactive quiz generator from study document notes.',
          previewHeading: 'AI Navigator Interactive Quiz',
          code: `export function QuizCard() {\n  return <button className="btn">Start 5-Question Quiz</button>;\n}`,
        },
        {
          id: 'gal-ops',
          name: 'Ticket Triage Dashboard',
          desc: 'Automated customer complaint priority classification with Gemini.',
          previewHeading: 'Operations Triage Dashboard',
          code: `export function TriageBoard() {\n  return <div>3 High-Priority Tickets Detected</div>;\n}`,
        },
      ]
    : [
        {
          id: 'gal-quiz',
          name: 'AI Quiz Multiverse',
          desc: 'Generator kuis interaktif dari catatan dokumen belajar.',
          previewHeading: 'Kuis Interaktif AI Navigator',
          code: `export function QuizCard() {\n  return <button className="btn">Mulai Kuis 5 Soal</button>;\n}`,
        },
        {
          id: 'gal-ops',
          name: 'Dashboard Triase Tiket',
          desc: 'Klasifikasi prioritas keluhan pelanggan otomatis dengan Gemini.',
          previewHeading: 'Dashboard Triase Operasional',
          code: `export function TriageBoard() {\n  return <div>3 Tiket Prioritas Tinggi Terdeteksi</div>;\n}`,
        },
      ];

export const GoogleAIStudioReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';

  const defaultAppName = en ? 'Team ROI Calculator' : 'Kalkulator ROI Tim';
  const defaultAppCode = en
    ? `import React from 'react';\n\nexport default function App() {\n  return (\n    <main className="panel">\n      <h1>Team ROI Calculator</h1>\n      <p>Estimated savings: 12 hrs/month</p>\n    </main>\n  );\n}`
    : `import React from 'react';\n\nexport default function App() {\n  return (\n    <main className="panel">\n      <h1>Kalkulator ROI Tim</h1>\n      <p>Estimasi penghematan: 12 jam/bulan</p>\n    </main>\n  );\n}`;
  const defaultPreviewNote = en ? 'Estimated savings: 12 hrs/month' : 'Estimasi penghematan: 12 jam/bulan';
  const defaultInitialChatText = en
    ? 'Initial app is ready in preview. Use the Code tab, Annotation mode ("Edit"), or Publish to Cloud Run.'
    : 'Aplikasi awal siap di pratinjau. Gunakan tab Code, Annotation mode ("Edit"), atau Publish ke Cloud Run.';

  const [section, setSection] = useState<'start' | 'build' | 'gallery'>('start');
  const [buildPrompt, setBuildPrompt] = useState('');
  const [appName, setAppName] = useState(defaultAppName);
  const [appCode, setAppCode] = useState(defaultAppCode);
  const [previewHeading, setPreviewHeading] = useState(defaultAppName);
  const [previewNote, setPreviewNote] = useState(defaultPreviewNote);
  const [previewTab, setPreviewTab] = useState<'preview' | 'code'>('preview');
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'mobile'>('desktop');

  // Annotation mode & chat iteration
  const [annotationMode, setAnnotationMode] = useState(false);
  const [annotatedTarget, setAnnotatedTarget] = useState<string | null>(null);
  const [iterPrompt, setIterPrompt] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'gemini'; text: string }>>([
    { sender: 'gemini', text: defaultInitialChatText },
  ]);
  const [checkpoints, setCheckpoints] = useState<string[]>(['v1 · Initial build']);
  const [isBuilding, setIsBuilding] = useState(false);

  const [githubModal, setGithubModal] = useState(false);
  const [publishModal, setPublishModal] = useState(false);
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);
  const { toast, notify } = useReplicaToast(2800);

  const prevEnRef = useRef(en);
  useEffect(() => {
    if (prevEnRef.current === en) return;
    prevEnRef.current = en;
    if (chatHistory.length === 1 && checkpoints.length === 1) {
      setAppName(defaultAppName);
      setAppCode(defaultAppCode);
      setPreviewHeading(defaultAppName);
      setPreviewNote(defaultPreviewNote);
      setChatHistory([{ sender: 'gemini', text: defaultInitialChatText }]);
    }
  }, [en, chatHistory.length, checkpoints.length, defaultAppName, defaultAppCode, defaultPreviewNote, defaultInitialChatText]);

  const galleryApps = getGalleryApps(en);

  const handleStartBuild = (promptText?: string) => {
    const p = (promptText ?? buildPrompt).trim();
    if (!p) return;
    setIsBuilding(true);
    setSection('build');
    setAppName(p.slice(0, 32));
    setPreviewHeading(p.slice(0, 32));
    window.setTimeout(() => {
      setChatHistory([
        { sender: 'user', text: p },
        {
          sender: 'gemini',
          text: en
            ? `Built "${p.slice(0, 32)}": React + Vite ready in the Preview & Code panels.`
            : `Built "${p.slice(0, 32)}": React + Vite siap di panel Preview & Code.`,
        },
      ]);
      setIsBuilding(false);
    }, 300);
  };

  const handleIterate = (e: React.FormEvent) => {
    e.preventDefault();
    const text = iterPrompt.trim();
    if (!text || isBuilding) return;
    setIterPrompt('');
    setIsBuilding(true);

    window.setTimeout(() => {
      const targetInfo = annotatedTarget
        ? en
          ? `[Annotation on "${annotatedTarget}"] `
          : `[Anotasi pada "${annotatedTarget}"] `
        : '';
      setPreviewNote(en ? `Updated: ${targetInfo}${text}` : `Diperbarui: ${targetInfo}${text}`);
      setAppCode((prev) => `${prev}\n// ${targetInfo}${text}`);
      setCheckpoints((prev) => [...prev, `v${prev.length + 1} · ${text.slice(0, 24)}`]);
      setChatHistory((prev) => [
        ...prev,
        { sender: 'user', text: `${targetInfo}${text}` },
        {
          sender: 'gemini',
          text: en
            ? `Done! ${targetInfo}changes applied to code & preview.`
            : `Selesai! Perubahan ${targetInfo}diterapkan ke kode & pratinjau.`,
        },
      ]);
      setAnnotationMode(false);
      setAnnotatedTarget(null);
      setIsBuilding(false);
    }, 300);
  };

  const handleCopyApp = (item: GalleryApp) => {
    setAppName(`Remix ${item.name}`);
    setPreviewHeading(item.previewHeading);
    setAppCode(item.code);
    setSection('build');
    notify(en ? `Copied "${item.name}" to your Build workspace` : `Copy app "${item.name}" berhasil ke ruang Build Anda`);
  };

  return (
    <div
      className="theme-aistudio rounded-2xl overflow-hidden border relative"
      style={{
        backgroundColor: 'var(--ais-surface)',
        color: 'var(--ais-text)',
        borderColor: 'var(--ais-outline)',
        fontFamily: 'var(--ais-font-sans)',
      }}
    >
      {/* Top Bar */}
      <header
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline-var)' }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--ais-link)' }} />
          <span className="font-semibold">Google AI Studio</span>
          <span className="px-2 py-0.5 rounded-full text-[11px]" style={{ backgroundColor: 'var(--ais-btn)' }}>
            Build Mode
          </span>
        </div>
        <nav className="flex items-center gap-1.5" aria-label={en ? 'AI Studio Navigation' : 'Navigasi AI Studio'}>
          {[
            { id: 'start', label: 'New app' },
            { id: 'build', label: 'Build workspace' },
            { id: 'gallery', label: 'Gallery' },
          ].map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setSection(nav.id as 'start' | 'build' | 'gallery')}
              className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg text-xs border"
              style={{
                backgroundColor: section === nav.id ? 'var(--ais-btn)' : 'transparent',
                borderColor: 'var(--ais-outline)',
                color: section === nav.id ? 'var(--ais-text-on-btn)' : 'var(--ais-text-muted)',
              }}
            >
              {nav.label}
            </button>
          ))}
        </nav>
      </header>

      {section === 'start' && (
        /* Build Start Screen */
        <div className="p-6 max-w-2xl mx-auto space-y-5 min-h-[520px] flex flex-col justify-center">
          <div className="text-center space-y-1.5">
            <span className="inline-block px-3 py-1 rounded-full text-[11px]" style={{ backgroundColor: 'var(--ais-container-high)' }}>
              Gemini 4 Neon is here
            </span>
            <h1 className="text-2xl font-semibold">Build your ideas with Gemini</h1>
          </div>

          <div
            className="p-3.5 rounded-2xl border space-y-3"
            style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline)' }}
          >
            <textarea
              rows={3}
              value={buildPrompt}
              onChange={(e) => setBuildPrompt(e.target.value)}
              placeholder="Describe an app and let Gemini do the rest"
              aria-label="Describe an app and let Gemini do the rest"
              className="w-full resize-none bg-transparent text-xs"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {['Use Google Search data', 'Add database and auth', 'Add Gemini intelligence'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setBuildPrompt((v) => `${v ? `${v} + ` : ''}${chip}`)}
                    className="px-2.5 py-1 rounded-lg text-[11px] border"
                    style={{ backgroundColor: 'var(--ais-container-high)', borderColor: 'var(--ais-outline)' }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleStartBuild(buildPrompt || (en ? 'SME KPI Monitoring Dashboard' : 'Dashboard Monitoring KPI UMKM'))}
                className="min-h-[44px] sm:min-h-[34px] px-3.5 rounded-lg text-xs font-semibold"
                style={{ backgroundColor: 'var(--ais-accent)', color: 'var(--ais-text-on-btn)' }}
              >
                Build app
              </button>
            </div>
          </div>
        </div>
      )}

      {section === 'gallery' && (
        /* App Gallery -> Copy App */
        <div className="p-5 space-y-4 min-h-[520px]">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <LayoutGrid className="w-4 h-4" style={{ color: 'var(--ais-link)' }} />
              <span>Gallery apps</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {galleryApps.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border flex flex-col justify-between gap-3"
                style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline)' }}
              >
                <div>
                  <h3 className="text-sm font-semibold">{item.name}</h3>
                  <p className="text-xs mt-1" style={{ color: 'var(--ais-text-muted)' }}>
                    {item.desc}
                  </p>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopyApp(item)}
                    className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg text-xs font-medium flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--ais-btn)', color: 'var(--ais-text-on-btn)' }}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy app</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'build' && (
        /* Split Build Workspace */
        <div className="flex flex-col min-h-[540px]">
          {/* App Action Header */}
          <div
            className="px-4 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{ backgroundColor: 'var(--ais-container-high)', borderColor: 'var(--ais-outline-var)' }}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSection('start')}
                aria-label="Back to start"
                className="p-1.5 rounded-lg"
                style={{ color: 'var(--ais-text-muted)' }}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="font-semibold">{appName}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => notify(en ? 'App copied to My apps' : 'App disalin ke My apps')}
                className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border flex items-center gap-1"
                style={{ borderColor: 'var(--ais-outline)' }}
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy app</span>
              </button>
              <button
                type="button"
                onClick={() => setGithubModal(true)}
                className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border flex items-center gap-1"
                style={{ borderColor: 'var(--ais-outline)' }}
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub / ZIP</span>
              </button>
              <button
                type="button"
                onClick={() => setPublishModal(true)}
                className="min-h-[44px] sm:min-h-[32px] px-3 rounded-lg font-semibold flex items-center gap-1"
                style={{ backgroundColor: 'var(--ais-accent)', color: 'var(--ais-text-on-btn)' }}
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Open publish settings</span>
              </button>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
            {/* Left Chat & Files Pane */}
            <div className="lg:col-span-5 p-3.5 flex flex-col justify-between gap-3 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--ais-outline-var)' }}>
              <div className="space-y-3 overflow-y-auto">
                <div className="flex flex-wrap gap-1.5">
                  {['package.json', 'src/App.tsx', 'src/index.css'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setPreviewTab('code')}
                      className="px-2 py-1 rounded-md text-[11px] border flex items-center gap-1"
                      style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline-var)' }}
                    >
                      <Folder className="w-3 h-3" />
                      <span>{f}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-2 text-xs">
                  {chatHistory.map((m, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl"
                      style={{
                        backgroundColor: m.sender === 'user' ? 'var(--ais-container-highest)' : 'var(--ais-container)',
                      }}
                    >
                      <div className="font-semibold text-[10px] mb-0.5" style={{ color: 'var(--ais-link)' }}>
                        {m.sender === 'user' ? (en ? 'You' : 'Anda') : 'Gemini Pro'}
                      </div>
                      <div>{m.text}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--ais-text-muted)' }}>
                  <span>Checkpoint: {checkpoints[checkpoints.length - 1]}</span>
                  {checkpoints.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCheckpoints((c) => c.slice(0, -1));
                        notify(en ? 'Restored to previous version' : 'Restore to previous version dijalankan');
                      }}
                      className="flex items-center gap-1"
                      style={{ color: 'var(--ais-link)' }}
                    >
                      <RotateCcw className="w-3 h-3" /> Restore
                    </button>
                  )}
                </div>
              </div>

              <form onSubmit={handleIterate} className="p-2.5 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline)' }}>
                {annotatedTarget && (
                  <div className="text-[11px] px-2 py-1 rounded bg-black/20 flex items-center justify-between">
                    <span>
                      {en ? 'Annotation target:' : 'Target anotasi:'} {annotatedTarget}
                    </span>
                    <button type="button" onClick={() => setAnnotatedTarget(null)} aria-label={en ? 'Clear annotation' : 'Hapus anotasi'}>
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
                <textarea
                  rows={2}
                  value={iterPrompt}
                  onChange={(e) => setIterPrompt(e.target.value)}
                  placeholder="Make changes, add new features, ask for anything"
                  aria-label="Make changes, add new features, ask for anything"
                  className="w-full resize-none bg-transparent text-xs"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!iterPrompt.trim() || isBuilding}
                    className="min-h-[44px] sm:min-h-[32px] px-3 rounded-lg text-xs font-medium flex items-center gap-1 disabled:opacity-40"
                    style={{ backgroundColor: 'var(--ais-btn)', color: 'var(--ais-text-on-btn)' }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Preview & Code Pane */}
            <div className="lg:col-span-7 p-3.5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div
                  role="radiogroup"
                  aria-label={en ? 'Build view' : 'Tampilan build'}
                  className="flex rounded-lg p-0.5 border"
                  style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline)' }}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={previewTab === 'preview'}
                    onClick={() => setPreviewTab('preview')}
                    className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-md flex items-center gap-1"
                    style={{ backgroundColor: previewTab === 'preview' ? 'var(--ais-btn)' : 'transparent' }}
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={previewTab === 'code'}
                    onClick={() => setPreviewTab('code')}
                    className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-md flex items-center gap-1"
                    style={{ backgroundColor: previewTab === 'code' ? 'var(--ais-btn)' : 'transparent' }}
                  >
                    <Code2 className="w-3.5 h-3.5" /> Code
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDevicePreview((d) => (d === 'desktop' ? 'mobile' : 'desktop'))}
                    aria-label="Select device preview"
                    className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg border flex items-center gap-1"
                    style={{ borderColor: 'var(--ais-outline)' }}
                  >
                    {devicePreview === 'desktop' ? <Monitor className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                    <span>{devicePreview === 'desktop' ? 'Desktop' : 'Mobile'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnotationMode((v) => !v)}
                    className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg border flex items-center gap-1"
                    style={{
                      backgroundColor: annotationMode ? 'var(--ais-accent)' : 'transparent',
                      borderColor: 'var(--ais-outline)',
                      color: annotationMode ? 'var(--ais-text-on-btn)' : 'var(--ais-text)',
                    }}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{annotationMode ? (en ? 'Annotating Active' : 'Anotasi Aktif') : 'Edit (Annotate)'}</span>
                  </button>
                </div>
              </div>

              {previewTab === 'preview' ? (
                <div
                  className={`flex-1 rounded-xl border p-4 mx-auto w-full flex flex-col justify-center ${
                    devicePreview === 'mobile' ? 'max-w-[340px]' : ''
                  }`}
                  style={{ backgroundColor: 'var(--ais-container)', borderColor: 'var(--ais-outline)' }}
                >
                  {isBuilding ? (
                    <div className="text-center text-xs animate-pulse">Loading your app...</div>
                  ) : (
                    <div className="space-y-3">
                      {annotationMode && (
                        <div className="text-[11px] px-2.5 py-1.5 rounded-lg" style={{ backgroundColor: 'var(--ais-accent)', color: 'var(--ais-text-on-btn)' }}>
                          {en
                            ? 'Annotation mode active: click a component below to mark visual revisions.'
                            : 'Annotation mode aktif: klik komponen di bawah untuk menandai revisi visual.'}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => annotationMode && setAnnotatedTarget(en ? 'Main Card Header' : 'Judul Kartu Utama')}
                        className="w-full p-3 rounded-xl border text-left"
                        style={{
                          backgroundColor: 'var(--ais-container-high)',
                          borderColor:
                            annotatedTarget === (en ? 'Main Card Header' : 'Judul Kartu Utama')
                              ? 'var(--ais-link)'
                              : 'var(--ais-outline)',
                        }}
                      >
                        <div className="text-sm font-semibold">{previewHeading}</div>
                        <div className="text-xs mt-1" style={{ color: 'var(--ais-text-muted)' }}>
                          {previewNote}
                        </div>
                      </button>
                      {deployedUrl && (
                        <div className="text-[11px] flex items-center gap-1.5" style={{ color: 'var(--ais-success)' }}>
                          <Check className="w-3.5 h-3.5" /> {en ? 'Live on Cloud Run:' : 'Live di Cloud Run:'}{' '}
                          {deployedUrl}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <pre
                  className="flex-1 p-3.5 rounded-xl border text-xs overflow-x-auto"
                  style={{
                    backgroundColor: 'var(--ais-container)',
                    borderColor: 'var(--ais-outline)',
                    fontFamily: 'var(--ais-font-mono)',
                  }}
                >
                  {appCode}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal GitHub Sync / ZIP */}
      {githubModal && (
        <ReplicaModalShell
          onClose={() => setGithubModal(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--ais-container)',
            borderColor: 'var(--ais-outline)',
            color: 'var(--ais-text)',
          }}
        >
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-semibold">
              {en ? 'GitHub Sync & Download ZIP' : 'Sinkronisasi GitHub & Unduh ZIP'}
            </h3>
            <p style={{ color: 'var(--ais-text-muted)' }}>
              {en
                ? 'Pull or push changes to your GitHub repository, or download the project as a ZIP archive [VERIFIED-DOCS].'
                : 'Tarik atau dorong perubahan ke repositori GitHub Anda, atau unduh proyek sebagai arsip ZIP [VERIFIED-DOCS].'}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setGithubModal(false);
                  notify(en ? 'Downloading project as ZIP' : 'Mengunduh proyek sebagai ZIP');
                }}
                className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border flex items-center gap-1"
                style={{ borderColor: 'var(--ais-outline)' }}
              >
                <Download className="w-3.5 h-3.5" /> Download ZIP
              </button>
              <button
                type="button"
                onClick={() => {
                  setGithubModal(false);
                  notify(en ? 'GitHub sync succeeded' : 'Sinkronisasi GitHub berhasil');
                }}
                className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg font-semibold"
                style={{ backgroundColor: 'var(--ais-accent)', color: 'var(--ais-text-on-btn)' }}
              >
                {en ? 'Sync to GitHub' : 'Sync ke GitHub'}
              </button>
            </div>
          </div>
        </ReplicaModalShell>
      )}

      {/* Modal Cloud Run Publish */}
      {publishModal && (
        <ReplicaModalShell
          onClose={() => setPublishModal(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--ais-container)',
            borderColor: 'var(--ais-outline)',
            color: 'var(--ais-text)',
          }}
        >
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-semibold">
              {en ? 'Publish to Google Cloud Run' : 'Publish ke Google Cloud Run'}
            </h3>
            <p style={{ color: 'var(--ais-text-muted)' }}>
              {en
                ? 'Packages your full-stack app and deploys it to Cloud Run (requires an active Google Cloud project / billing) [VERIFIED-DOCS].'
                : 'Mengemas aplikasi full-stack dan mendeploy-nya ke Cloud Run (membutuhkan proyek Google Cloud / billing aktif) [VERIFIED-DOCS].'}
            </p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPublishModal(false)} className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border" style={{ borderColor: 'var(--ais-outline)' }}>
                {en ? 'Cancel' : 'Batalkan'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeployedUrl(en ? 'https://sample-app-sim.a.run.app' : 'https://contoh-app-simulasi.a.run.app');
                  setPublishModal(false);
                  notify(en ? 'Cloud Run deploy complete (simulated)' : 'Deploy Cloud Run selesai (simulasi)');
                }}
                className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg font-semibold"
                style={{ backgroundColor: 'var(--ais-accent)', color: 'var(--ais-text-on-btn)' }}
              >
                {en ? 'Deploy to Cloud Run' : 'Deploy ke Cloud Run'}
              </button>
            </div>
          </div>
        </ReplicaModalShell>
      )}

      {toast && (
        <div
          role="status"
          className="absolute bottom-3 right-3 z-40 px-3 py-2 rounded-lg border text-xs"
          style={{ backgroundColor: 'var(--ais-container-high)', borderColor: 'var(--ais-outline)', color: 'var(--ais-link)' }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
