# Catatan untuk Tim Backend: `POST /progress` & `POST /auth/refresh`

Frontend AI Navigator sudah dijaga (commit terbaru), tapi pengaman terakhir harus ada di server.

## 1. `POST /api/v1/progress` harus menggabungkan, bukan menimpa

Saat ini payload dari browser dianggap kebenaran penuh. Browser dengan data kosong (perangkat baru, cache dihapus) bisa menghapus progres peserta.

Aturan merge yang diminta, per user:

| Field | Aturan |
| --- | --- |
| `completedModules`, `completedCheckpoints`, `unlockedBadges`, `openedChests` | Gabungan (union) data lama + data baru |
| `moduleScores`, `moduleRevisits`, `dailyXpHistory`, `dailyMinutesHistory` | Per key ambil nilai terbesar |
| `xp`, `streakDays`, `currentModuleId` | Ambil nilai terbesar |
| Field lain | Boleh ditimpa data baru |

Pengecualian: reset progres oleh admin dari CMS tetap menimpa.

## 2. `POST /api/v1/auth/refresh` dan rotasi refresh token

Kalau refresh token dirotasi (token lama langsung mati), dua permintaan refresh yang hampir bersamaan membuat yang kedua gagal dan peserta ter-logout. Frontend sudah menyatukan permintaan refresh, tapi sebaiknya server memberi masa tenggang singkat (misalnya 30 detik) untuk refresh token lama.

## 3. Pemulihan peserta yang progresnya hilang

Contoh kasus: Aldi Rizal Prasetya (sampai modul 10). Mohon cek riwayat atau backup tabel progress, lalu pulihkan `completedModules` dan `moduleScores` miliknya.
