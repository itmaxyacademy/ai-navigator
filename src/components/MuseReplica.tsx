import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  CheckSquare,
  Clock,
  Fingerprint,
  Lightbulb,
  ListChecks,
  Menu,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Plus,
  Search,
  Shapes,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react';
import { ReplicaViewportBar } from './simulators/ReplicaViewportBar';
import { useContentLocale } from '../i18n/contentRegistry';

// Sumber: design/muse/flows.md (2026-12-08), screenshot peninjau [VERIFIED-THIRDPARTY] + Help Center [VERIFIED-DOCS].
// Data contoh buatan sendiri; avatar placeholder netral (bukan karakter asli).

type MuseTab = 'Chat' | 'Feed' | 'Ideas' | 'Goals' | 'Library' | 'Apps';
type PanelTab = 'activity' | 'approvals' | 'upcoming' | 'soul';

interface ChatMsg {
  id: string;
  from: 'agent' | 'user';
  text: string;
}

interface Approval {
  id: string;
  action: string;
  detail: string;
  status: 'pending' | 'approved' | 'denied';
}

const GOAL_CATEGORIES = ['Health', 'Relationships', 'Finance', 'Career', 'Interests', 'Productivity', 'Other'];

const SETTINGS_ITEMS = [
  'Connectors', 'Wallet', 'Secure Credential Storage', 'Permissions', 'Messaging Channels', 'Devices',
  'Notifications', 'Appearance', 'Data Controls',
];

export const MuseReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [tab, setTab] = useState<MuseTab>('Chat');
  const [panelOpen, setPanelOpen] = useState(true);
  const [panelTab, setPanelTab] = useState<PanelTab>('activity');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [connected, setConnected] = useState(true);

  const [sideChats, setSideChats] = useState<Array<{ id: string; labelId: string; labelEn: string }>>([
    { id: 'sc-holiday', labelId: 'Rencana liburan', labelEn: 'Vacation plan' },
  ]);
  const [activeChat, setActiveChat] = useState('Main chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<ChatMsg & { textEn?: string }>>([
    {
      id: '1',
      from: 'agent',
      text: "Hai! Saya agen pribadi Anda. Dengan persetujuan Anda, saya bisa mengatur kalender, berbelanja, dan memakai aplikasi yang Anda hubungkan.",
      textEn: "Hi! I'm your personal agent. With your approval, I can manage your calendar, shop, and use the apps you connect.",
    },
    {
      id: '2',
      from: 'agent',
      text: 'Saya punya komputer sendiri (Secure VM) dengan browser, jadi tugas tetap jalan saat Anda pergi.',
      textEn: 'I have my own computer (Secure VM) with a browser, so tasks keep running while you are away.',
    },
  ]);
  const [activity, setActivity] = useState<Array<{ title: string; titleEn?: string; detail: string; detailEn?: string; dur: string }>>([
    {
      title: 'Ringkas email masuk',
      titleEn: 'Summarize incoming emails',
      detail: 'Merangkum 12 email jadi 3 prioritas',
      detailEn: 'Summarized 12 emails into 3 priorities',
      dur: '0:41',
    },
  ]);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [feedVotes, setFeedVotes] = useState<Record<number, 'up' | 'down'>>({});
  const [goals, setGoals] = useState<Array<{ cat: string; name: string; nameEn?: string; progress: number }>>([
    { cat: 'Health', name: 'Jalan kaki 8.000 langkah/hari', nameEn: 'Walk 8,000 steps/day', progress: 40 },
  ]);
  const [libraryTab, setLibraryTab] = useState<'Artifacts' | 'Media'>('Artifacts');
  const [artifacts, setArtifacts] = useState<string[]>([]);

  const ideas = [
    {
      catKey: 'for-you',
      cat: en ? 'For You' : 'Untuk Anda',
      title: en ? 'Tell me the vibe, and I’ll find a place to work.' : 'Ceritakan suasananya, saya carikan tempat kerja.',
      desc: en ? 'I’ll find cafes with Wi-Fi & outlets, check opening hours, and add them to your calendar.' : 'Saya cari kafe dengan wifi & colokan, cek jam buka, lalu masukkan ke kalender Anda.',
    },
    {
      catKey: 'for-you',
      cat: en ? 'For You' : 'Untuk Anda',
      title: en ? 'Ticket prices dropped? I’ll book within your budget.' : 'Harga tiket turun? Saya pesan sesuai budget.',
      desc: en ? 'Give me the route, dates, and price cap; I’ll monitor daily and ask approval before paying.' : 'Beri rute, tanggal, dan batas harga; saya pantau tiap hari dan minta persetujuan sebelum membayar.',
    },
    {
      catKey: 'health',
      cat: 'Health & Fitness',
      title: en ? 'Snap a photo of your meal, and I’ll log the calories.' : 'Foto makanan Anda, saya catat kalorinya.',
      desc: en ? 'Send a photo of your plate; I’ll estimate nutrition and save daily totals.' : 'Kirim foto piring; saya perkirakan nutrisi dan simpan total harian.',
    },
  ];

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const needsApproval = /kirim|beli|pesan|bayar|email|book|send|buy|order|pay/i.test(text);
    const next: Array<ChatMsg & { textEn?: string }> = [...messages, { id: `u${Date.now()}`, from: 'user', text }];
    if (needsApproval) {
      next.push({
        id: `a${Date.now()}`,
        from: 'agent',
        text: en
          ? 'I have prepared the action. Since this is a sensitive action, I need your approval first (see the approval card).'
          : 'Saya sudah menyiapkan aksinya. Karena ini aksi penting, saya butuh persetujuan Anda dulu (lihat kartu persetujuan).',
      });
      setApprovals((p) => [
        {
          id: `ap${Date.now()}`,
          action: text.slice(0, 48),
          detail: en ? 'Waiting for approval before running in Secure VM' : 'Menunggu persetujuan sebelum dijalankan di Secure VM',
          status: 'pending',
        },
        ...p,
      ]);
      setPanelOpen(true);
      setPanelTab('approvals');
    } else {
      next.push({
        id: `a${Date.now()}`,
        from: 'agent',
        text: en
          ? 'Got it, I’ll run this in the Secure VM and save the result to your Library.'
          : 'Siap, saya kerjakan di Secure VM dan hasilnya saya simpan ke Library.',
      });
      setActivity((p) => [
        {
          title: text.slice(0, 40),
          detail: en ? 'Completed: document saved to Library' : 'Selesai: dokumen disimpan ke Library',
          dur: '0:30',
        },
        ...p,
      ]);
      setArtifacts((p) => [`${en ? 'Document' : 'Dokumen'}: ${text.slice(0, 30)}`, ...p]);
    }
    setMessages(next);
    setInput('');
  };

  const decide = (id: string, status: 'approved' | 'denied') => {
    setApprovals((p) => p.map((a) => (a.id === id ? { ...a, status } : a)));
    const ap = approvals.find((a) => a.id === id);
    if (ap && status === 'approved') {
      setActivity((p) => [
        { title: ap.action, detail: en ? 'Approved & executed' : 'Disetujui & dijalankan', dur: '0:22' },
        ...p,
      ]);
    }
  };

  const navItems: Array<{ id: MuseTab; icon: React.ReactNode }> = [
    { id: 'Chat', icon: <MessageCircle className="w-5 h-5" /> },
    { id: 'Feed', icon: <Search className="w-5 h-5" /> },
    { id: 'Library', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'Ideas', icon: <Lightbulb className="w-5 h-5" /> },
    { id: 'Goals', icon: <CheckSquare className="w-5 h-5" /> },
    { id: 'Apps', icon: <Shapes className="w-5 h-5" /> },
  ];

  const isMobile = viewport === 'mobile';
  const pill = (active: boolean): React.CSSProperties => ({
    backgroundColor: active ? 'var(--muse-raised)' : 'transparent',
    color: active ? 'var(--muse-text)' : 'var(--muse-text-muted)',
  });

  const renderMain = () => {
    if (tab === 'Chat') {
      return (
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto space-y-2.5 p-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className="max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed"
                  style={
                    m.from === 'user'
                      ? { backgroundColor: 'var(--muse-user-bubble)', color: 'var(--muse-on-user-bubble)', fontWeight: 600 }
                      : { backgroundColor: 'var(--muse-bubble)', color: 'var(--muse-text)' }
                  }
                >
                  {en && m.textEn ? m.textEn : m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-full border" style={{ backgroundColor: 'var(--muse-bubble)', borderColor: 'var(--muse-border)' }}>
              <button
                type="button"
                aria-label={en ? 'Add attachment' : 'Tambah lampiran'}
                onClick={() =>
                  setInput((prev) =>
                    prev.includes('[Lampiran:') || prev.includes('[Attachment:')
                      ? prev
                      : `${en ? '[Attachment: meeting_schedule.pdf]' : '[Lampiran: jadwal_rapat.pdf]'} ${prev}`.trim()
                  )
                }
                className="p-1 cursor-pointer"
                style={{ color: 'var(--muse-text-secondary)' }}
              >
                <Plus className="w-4 h-4" />
              </button>
              <input
                aria-label="Message"
                placeholder="Message"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                className="flex-1 bg-transparent text-xs"
                style={{ color: 'var(--muse-text)' }}
              />
              <button type="button" aria-label={en ? 'Send or record voice' : 'Kirim atau rekam suara'} onClick={send} className="p-1 cursor-pointer" style={{ color: 'var(--muse-text-secondary)' }}><Mic className="w-4 h-4" /></button>
            </div>
            <p className="text-[10px] mt-1.5 px-2" style={{ color: 'var(--muse-text-muted)' }}>
              {en
                ? 'Try: "Send meeting confirmation email" (triggers approval) or "Create budget summary" (runs immediately).'
                : 'Coba: "Kirim email konfirmasi rapat" (memicu persetujuan) atau "Buat ringkasan anggaran" (langsung jalan).'}
            </p>
          </div>
        </div>
      );
    }
    if (tab === 'Feed') {
      const items = en
        ? ['Schedule: team meeting tomorrow at 09:00', 'News: ticket prices on your favorite route dropped 12%', 'Reminder: internet bill due Friday']
        : ['Jadwal: rapat tim besok 09.00', 'Berita: harga tiket rute favorit Anda turun 12%', 'Pengingat: tagihan internet jatuh tempo Jumat'];
      return (
        <div className="p-5 space-y-3">
          <input aria-label={en ? 'Feed instructions' : 'Instruksi feed'} placeholder="Create a feed about my interests..." className="w-full px-3 py-2 rounded-xl border text-xs bg-transparent" style={{ borderColor: 'var(--muse-border)', color: 'var(--muse-text)' }} />
          {items.map((it, i) => (
            <div key={i} className="p-3 rounded-xl border text-xs space-y-2" style={{ backgroundColor: 'var(--muse-bubble)', borderColor: 'var(--muse-border)' }}>
              <div>{it}</div>
              <div className="flex gap-2">
                <button type="button" aria-label="Thumbs Up" onClick={() => setFeedVotes((v) => ({ ...v, [i]: 'up' }))} className="p-1.5 rounded-lg cursor-pointer" style={{ color: feedVotes[i] === 'up' ? 'var(--muse-connected)' : 'var(--muse-text-muted)' }}><ThumbsUp className="w-3.5 h-3.5" /></button>
                <button type="button" aria-label="Thumbs Down" onClick={() => setFeedVotes((v) => ({ ...v, [i]: 'down' }))} className="p-1.5 rounded-lg cursor-pointer" style={{ color: feedVotes[i] === 'down' ? 'var(--muse-danger)' : 'var(--muse-text-muted)' }}><ThumbsDown className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => { setTab('Chat'); setInput(`${en ? 'Discuss' : 'Bahas'}: ${it}`); }} className="px-2 py-1 rounded-lg text-[11px] cursor-pointer" style={{ backgroundColor: 'var(--muse-raised)', color: 'var(--muse-text)' }}>Discussion</button>
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (tab === 'Ideas') {
      const cats = Array.from(new Set(ideas.map((i) => i.cat)));
      return (
        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-xl font-bold">Ideas</h3>
            <p className="text-xs" style={{ color: 'var(--muse-text-secondary)' }}>
              {en ? 'I am always thinking of new ways to help you. My favorite ideas appear here.' : 'Saya selalu memikirkan cara baru untuk membantu Anda. Ide favorit saya muncul di sini.'}
            </p>
          </div>
          {cats.map((c) => (
            <div key={c} className="space-y-1.5">
              {c !== 'Untuk Anda' && c !== 'For You' && <h4 className="text-sm font-bold pt-2">{c}</h4>}
              {ideas.filter((i) => i.cat === c).map((idea) => (
                <button key={idea.title} type="button" onClick={() => { setTab('Chat'); setInput(idea.title); }} className="w-full text-left p-3 rounded-xl flex gap-3 cursor-pointer hover:opacity-90" style={{ backgroundColor: 'var(--muse-bubble)' }}>
                  <Lightbulb className="w-5 h-5 shrink-0" style={{ color: 'var(--muse-warning)' }} />
                  <span className="flex-1">
                    <span className="block text-xs font-bold">{idea.title}</span>
                    <span className="block text-[11px]" style={{ color: 'var(--muse-text-muted)' }}>{idea.desc}</span>
                  </span>
                  <MoreHorizontal className="w-4 h-4 shrink-0" style={{ color: 'var(--muse-text-muted)' }} />
                </button>
              ))}
            </div>
          ))}
        </div>
      );
    }
    if (tab === 'Goals') {
      return (
        <div className="p-5 space-y-4 text-xs">
          <div className="space-y-2">
            <h4 className="text-sm font-bold">Tracking</h4>
            {goals.map((g, i) => (
              <div key={i} className="p-3 rounded-xl space-y-1.5" style={{ backgroundColor: 'var(--muse-bubble)' }}>
                <div className="flex justify-between"><span className="font-semibold">{en && g.nameEn ? g.nameEn : g.name}</span><span style={{ color: 'var(--muse-text-muted)' }}>{g.cat}</span></div>
                <div className="h-1.5 rounded-full" style={{ backgroundColor: 'var(--muse-raised)' }}>
                  <div className="h-full rounded-full" style={{ width: `${g.progress}%`, backgroundColor: 'var(--muse-user-bubble)' }} />
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold">Create a Goal</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {GOAL_CATEGORIES.map((c) => (
                <button key={c} type="button" onClick={() => setGoals((p) => [...p, { cat: c, name: `Tujuan ${c} baru`, nameEn: `New ${c} goal`, progress: 0 }])} className="p-2.5 rounded-xl flex items-center justify-between cursor-pointer" style={{ backgroundColor: 'var(--muse-bubble)', color: 'var(--muse-text)' }}>
                  <span>{c}</span><Plus className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }
    if (tab === 'Library') {
      const list = libraryTab === 'Artifacts' ? artifacts : [];
      return (
        <div className="p-5 space-y-3 text-xs">
          <div role="tablist" className="flex gap-1">
            {(['Artifacts', 'Media'] as const).map((t) => (
              <button key={t} role="tab" aria-selected={libraryTab === t} type="button" onClick={() => setLibraryTab(t)} className="px-3 py-1.5 rounded-full cursor-pointer" style={pill(libraryTab === t)}>{t}</button>
            ))}
          </div>
          {list.length === 0 ? (
            <div className="p-8 text-center rounded-xl" style={{ backgroundColor: 'var(--muse-bubble)', color: 'var(--muse-text-muted)' }}>
              <p className="font-semibold" style={{ color: 'var(--muse-text)' }}>Nothing created yet</p>
              <p>Documents, dashboards, and other creations will appear here.</p>
            </div>
          ) : (
            list.map((a) => <div key={a} className="p-3 rounded-xl" style={{ backgroundColor: 'var(--muse-bubble)' }}>{a}</div>)
          )}
        </div>
      );
    }
    return (
      <div className="p-5 space-y-2 text-xs">
        <h3 className="text-sm font-bold">Apps & Connectors</h3>
        {(en ? ['Email', 'Calendar', 'File storage'] : ['Email', 'Kalender', 'Penyimpanan file']).map((app) => (
          <div key={app} className="p-3 rounded-xl flex justify-between" style={{ backgroundColor: 'var(--muse-bubble)' }}>
            <span>{app}</span><span style={{ color: 'var(--muse-text-muted)' }}>{en ? 'Connect via OAuth (sample data)' : 'Hubungkan via OAuth (data contoh)'}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderPanel = () => (
    <aside aria-label={en ? 'Assistant Panel' : 'Panel Assistant'} className="flex flex-col border-l" style={{ backgroundColor: 'var(--muse-panel)', borderColor: 'var(--muse-border)', width: isMobile ? '100%' : 280 }}>
      <div className="flex justify-end p-2">
        <button type="button" aria-label={en ? 'Close Assistant panel' : 'Tutup panel Assistant'} onClick={() => setPanelOpen(false)} className="p-1.5 cursor-pointer" style={{ color: 'var(--muse-text-muted)' }}><X className="w-4 h-4" /></button>
      </div>
      <div className="flex flex-col items-center gap-1 pb-3">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold" style={{ backgroundColor: 'var(--muse-raised)', color: 'var(--muse-text)' }} aria-hidden>A</div>
        <span className="text-sm font-bold">{en ? 'Assistant' : 'Asisten'}</span>
        <button type="button" onClick={() => setConnected((c) => !c)} className="text-[11px] flex items-center gap-1 cursor-pointer" style={{ color: 'var(--muse-text-secondary)' }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: connected ? 'var(--muse-connected)' : 'var(--muse-warning)' }} />
          {connected ? 'Connected' : 'Connecting…'}
        </button>
      </div>
      <div role="tablist" className="mx-3 p-1 rounded-full flex" style={{ backgroundColor: 'var(--muse-bubble)' }}>
        {([
          ['activity', <ListChecks key="a" className="w-4 h-4" />, en ? 'Activity' : 'Aktivitas'],
          ['approvals', <ShieldCheck key="b" className="w-4 h-4" />, en ? 'Approvals' : 'Persetujuan'],
          ['upcoming', <Clock key="c" className="w-4 h-4" />, 'Upcoming'],
          ['soul', <Fingerprint key="d" className="w-4 h-4" />, 'Soul & Memory'],
        ] as Array<[PanelTab, React.ReactNode, string]>).map(([id, icon, label]) => (
          <button key={id} role="tab" aria-selected={panelTab === id} aria-label={label} type="button" onClick={() => setPanelTab(id)} className="flex-1 py-1.5 rounded-full flex justify-center cursor-pointer" style={pill(panelTab === id)}>
            {icon}
          </button>
        ))}
      </div>
      <div className="p-3 space-y-2 text-xs overflow-y-auto">
        {panelTab === 'activity' && (
          <>
            <h4 className="font-bold text-sm">Today</h4>
            {activity.map((a, i) => (
              <div key={i} className="flex gap-2.5">
                <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--muse-text-secondary)' }} />
                <div>
                  <div className="font-semibold">{en && a.titleEn ? a.titleEn : a.title}</div>
                  <div style={{ color: 'var(--muse-text-muted)' }}>{en && a.detailEn ? a.detailEn : a.detail}</div>
                  <div style={{ color: 'var(--muse-text-muted)' }}>{a.dur}</div>
                </div>
              </div>
            ))}
          </>
        )}
        {panelTab === 'approvals' && (
          approvals.length === 0 ? (
            <p style={{ color: 'var(--muse-text-muted)' }}>
              {en ? 'No actions waiting for approval.' : 'Belum ada aksi yang menunggu persetujuan.'}
            </p>
          ) : (
            approvals.map((a) => (
              <div key={a.id} className="p-2.5 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--muse-bubble)', borderColor: a.status === 'pending' ? 'var(--muse-warning)' : 'var(--muse-border)' }}>
                <div className="font-semibold">{a.action}</div>
                <div style={{ color: 'var(--muse-text-muted)' }}>
                  {a.status === 'pending'
                    ? a.detail
                    : a.status === 'approved'
                    ? (en ? 'Approved' : 'Disetujui')
                    : (en ? 'Denied, not executed' : 'Ditolak, tidak dijalankan')}
                </div>
                {a.status === 'pending' && (
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => decide(a.id, 'approved')} className="px-2.5 py-1 rounded-full font-bold cursor-pointer" style={{ backgroundColor: 'var(--muse-user-bubble)', color: 'var(--muse-on-user-bubble)' }}>{en ? 'Approve' : 'Setujui'}</button>
                    <button type="button" onClick={() => decide(a.id, 'denied')} className="px-2.5 py-1 rounded-full cursor-pointer" style={{ backgroundColor: 'var(--muse-raised)', color: 'var(--muse-text)' }}>{en ? 'Deny' : 'Tolak'}</button>
                  </div>
                )}
              </div>
            ))
          )
        )}
        {panelTab === 'upcoming' && (
          <p style={{ color: 'var(--muse-text-muted)' }}>
            {en ? 'Reminder: check ticket prices tomorrow at 08:00 (sample).' : 'Pengingat: cek harga tiket besok 08.00 (contoh).'}
          </p>
        )}
        {panelTab === 'soul' && (
          <div className="space-y-2">
            {(en
              ? [
                  ['Soul', 'SOUL.md: assistant personality & values, editable by you.'],
                  ['Memory', 'MEMORY.md: long-term facts & preferences; ask "forget this" to delete.'],
                ]
              : [
                  ['Soul', 'SOUL.md: kepribadian & nilai asisten, bisa Anda edit.'],
                  ['Memory', 'MEMORY.md: fakta & preferensi jangka panjang; minta "forget this" untuk menghapus.'],
                ]
            ).map(([t, d]) => (
              <div key={t} className="p-2.5 rounded-xl" style={{ backgroundColor: 'var(--muse-bubble)' }}>
                <div className="font-bold">{t}</div>
                <div style={{ color: 'var(--muse-text-muted)' }}>{d}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <div className="space-y-2">
      <ReplicaViewportBar
        title="Meta Muse (`muse.ai`)"
        badge={en ? 'Reviewer screenshot [VERIFIED-THIRDPARTY] · 2026-12-08' : 'Screenshot peninjau [VERIFIED-THIRDPARTY] · 2026-12-08'}
        viewMode={viewport}
        onChangeViewMode={setViewport}
      />

      <div className={`theme-muse rounded-2xl overflow-hidden border mx-auto ${isMobile ? 'max-w-[390px]' : 'w-full'}`} style={{ backgroundColor: 'var(--muse-page)', borderColor: 'var(--muse-border)', color: 'var(--muse-text)', fontFamily: 'var(--muse-font)' }}>
        <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} min-h-[520px]`}>
          {!isMobile && (
            <nav aria-label={en ? 'Muse navigation' : 'Navigasi Muse'} className="w-14 flex flex-col items-center gap-2 py-4 border-r" style={{ backgroundColor: 'var(--muse-rail)', borderColor: 'var(--muse-border)' }}>
              {navItems.map((n) => (
                <button key={n.id} type="button" aria-label={n.id} aria-current={tab === n.id ? 'page' : undefined} onClick={() => setTab(n.id)} className="p-2.5 rounded-full cursor-pointer" style={pill(tab === n.id)}>{n.icon}</button>
              ))}
              <button type="button" aria-label="Menu & Settings" onClick={() => setSettingsOpen((s) => !s)} className="mt-auto p-2.5 rounded-full cursor-pointer" style={pill(settingsOpen)}><Menu className="w-5 h-5" /></button>
            </nav>
          )}

          {!isMobile && tab === 'Chat' && (
            <div className="w-48 p-3 space-y-1 border-r text-xs" style={{ backgroundColor: 'var(--muse-panel)', borderColor: 'var(--muse-border)' }}>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full mb-2" style={{ backgroundColor: 'var(--muse-bubble)', color: 'var(--muse-text-muted)' }}><Search className="w-3.5 h-3.5" /> Search</div>
              <button type="button" onClick={() => setActiveChat('Main chat')} className="w-full text-left px-2.5 py-2 rounded-lg cursor-pointer" style={pill(activeChat === 'Main chat')}>Main chat</button>
              <div className="flex items-center justify-between px-2.5 pt-2" style={{ color: 'var(--muse-text-muted)' }}>
                <span>Side chats</span>
                <button
                  type="button"
                  aria-label={en ? 'Create side chat' : 'Buat side chat'}
                  onClick={() =>
                    setSideChats((s) => [
                      ...s,
                      { id: `sc-${s.length + 1}`, labelId: `Topik ${s.length + 1}`, labelEn: `Topic ${s.length + 1}` },
                    ])
                  }
                  className="cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              {sideChats.map((s) => (
                <button key={s.id} type="button" onClick={() => setActiveChat(s.id)} className="w-full text-left px-2.5 py-2 rounded-lg cursor-pointer" style={pill(activeChat === s.id)}>
                  {en ? s.labelEn : s.labelId}
                </button>
              ))}
            </div>
          )}

          <main className="flex-1 min-w-0 flex flex-col relative">
            {isMobile && (
              <div className="flex items-center justify-between p-3">
                <button type="button" aria-label="Menu & Settings" onClick={() => setSettingsOpen((s) => !s)} className="p-2 rounded-full cursor-pointer" style={{ backgroundColor: 'var(--muse-bubble)' }}><Menu className="w-4 h-4" /></button>
                <button type="button" onClick={() => setPanelOpen((o) => !o)} className="text-xs flex items-center gap-1 cursor-pointer" style={{ color: 'var(--muse-text-secondary)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: connected ? 'var(--muse-connected)' : 'var(--muse-warning)' }} />
                  {en ? 'Assistant' : 'Asisten'} · {connected ? 'Connected' : 'Connecting…'}
                </button>
              </div>
            )}
            {!isMobile && !panelOpen && (
              <button type="button" onClick={() => setPanelOpen(true)} className="absolute top-3 right-3 text-[11px] px-2.5 py-1 rounded-full cursor-pointer z-10" style={{ backgroundColor: 'var(--muse-bubble)', color: 'var(--muse-text-secondary)' }}>
                {en ? 'Open Assistant' : 'Buka Assistant'}
              </button>
            )}
            {settingsOpen && (
              <div className="m-3 p-3 rounded-xl border text-xs space-y-1" style={{ backgroundColor: 'var(--muse-bubble)', borderColor: 'var(--muse-border)' }}>
                <div className="font-bold">Settings</div>
                <div style={{ color: 'var(--muse-text-muted)' }}>
                  {en ? 'Free plan weekly quota: 35% used (sample)' : 'Kuota mingguan paket gratis: 35% terpakai (contoh)'}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SETTINGS_ITEMS.map((s) => <span key={s} className="px-2 py-1 rounded-lg" style={{ backgroundColor: 'var(--muse-raised)' }}>{s}</span>)}
                </div>
              </div>
            )}
            <div className="flex-1 min-h-0">{renderMain()}</div>
            {isMobile && (
              <nav aria-label={en ? 'Muse navigation' : 'Navigasi Muse'} className="flex justify-around py-2 border-t" style={{ borderColor: 'var(--muse-border)' }}>
                {navItems.map((n) => (
                  <button key={n.id} type="button" aria-label={n.id} aria-current={tab === n.id ? 'page' : undefined} onClick={() => setTab(n.id)} className="p-2 rounded-full cursor-pointer" style={pill(tab === n.id)}>{n.icon}</button>
                ))}
              </nav>
            )}
          </main>

          {panelOpen && renderPanel()}
        </div>
      </div>
    </div>
  );
};
