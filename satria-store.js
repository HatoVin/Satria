// =====================================================================
// SATRIA Store — penyimpanan data demo di browser (localStorage).
// Dipakai bersama oleh KONSUMEN.html dan BATIKID.html supaya data
// tidak hilang saat halaman di-refresh. Belum ada server/database:
// data hanya tersimpan di browser yang sedang dipakai.
// =====================================================================
const SatriaStore = (() => {
    const KEY_PRODUCTS = 'satria.products';
    const KEY_CLAIMS = 'satria.claims';
    const KEY_FINANCE = 'satria.finance';
    const KEY_ACCOUNTS = 'satria.accounts';
    const KEY_SESSION = 'satria.session';
    const KEY_PROFILES = 'satria.profiles';
    const KEY_SCANS = 'satria.scans';
    const KEY_REPORTS = 'satria.reports';

    // Profil bawaan merchant demo (bisa diubah di menu Pengaturan dashboard)
    const DEFAULT_PROFILES = {
        admin: {
            name: 'Galeri Batik Berkah',
            kategori: 'Kriya & Kerajinan Kultural',
            deskripsi: 'Memproduksi karya batik tulis klasik sejak 1998. Menjaga nilai leluhur melalui canting dan malam alami.',
            whatsapp: '6281234567890',
            logo: ''
        }
    };

    // Akun demo bawaan. CATATAN: kata sandi disimpan apa adanya di browser
    // hanya karena ini prototipe tanpa server. Versi sungguhan wajib memakai
    // backend dengan kata sandi yang di-hash.
    const DEMO_ACCOUNT = { username: 'admin', password: 'satria123', name: 'Galeri Batik Berkah', region: 'Cirebon' };

    // UID tag milik kain contoh (Mega Mendung) yang sudah terdaftar.
    const DEMO_UID = '04:82:61:9A:F1:C3';
    // UID contoh untuk mensimulasikan tag palsu / tidak terdaftar.
    const FAKE_UID = '04:FF:13:37:00:BD';

    const DEFAULT_PRODUCTS = [
        {
            uid: DEMO_UID,
            motif: 'Mega Mendung Cirebonan',
            jenis: 'Batik Tulis Asli',
            kategori: 'Motif Kultural Keraton',
            filosofi: 'Pola awan Mega Mendung merepresentasikan awan pembawa hujan, simbol kesabaran, kedamaian, dan kebijaksanaan yang mendalam. Gradasi tujuh lapis warna pada motif ini melambangkan tujuh lapisan langit.',
            image: 'kainBatikMegaMendung.jpg',
            video: 'https://www.youtube.com/embed/qpVu2Jazn6k',
            merchant: 'Galeri Batik Berkah',
            merchantUsername: 'admin',
            createdAt: '2026-05-01'
        }
    ];

    const DEFAULT_FINANCE = [
        { id: 1, tanggal: '2026-05-12', bulan: 'Mei 2026', qty: 50, omzet: 15000000, profit: 9000000 },
        { id: 2, tanggal: '2026-05-20', bulan: 'Mei 2026', qty: 32, omzet: 8500000, profit: 5100000 }
    ];

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : structuredClone(fallback);
        } catch (e) {
            return structuredClone(fallback);
        }
    }

    function write(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            // Biasanya karena penyimpanan browser penuh (gambar terlalu banyak)
            alert('Penyimpanan browser penuh. Hapus beberapa produk atau tekan Reset Demo, lalu coba lagi.');
            throw e;
        }
    }

    // Kecilkan gambar dari input file lalu ubah jadi teks (data URL)
    // supaya muat disimpan di localStorage.
    function resizeImage(file, maxSize, type = 'image/jpeg', quality = 0.8) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error('File harus berupa gambar.'));
                return;
            }
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Gambar gagal dibaca.'));
            reader.onload = () => {
                const img = new Image();
                img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
                img.onload = () => {
                    const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL(type, quality));
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    // Ubah link YouTube biasa (watch?v=, youtu.be/, shorts/) jadi link embed.
    // Mengembalikan '' kalau bukan link YouTube.
    function toYoutubeEmbed(url) {
        const text = String(url || '').trim();
        const match = text.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
        return match ? `https://www.youtube.com/embed/${match[1]}` : '';
    }

    // Samakan format UID: huruf besar, tanpa spasi.
    function normalizeUid(uid) {
        return String(uid || '').trim().toUpperCase();
    }

    // Cegah teks input pengguna dibaca sebagai HTML.
    function escapeHtml(text) {
        return String(text ?? '').replace(/[&<>"']/g, ch => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[ch]));
    }

    return {
        DEMO_UID,
        FAKE_UID,
        normalizeUid,
        escapeHtml,
        resizeImage,
        toYoutubeEmbed,

        // --- Produk (registry tag NFC) ---
        getProducts: () => read(KEY_PRODUCTS, DEFAULT_PRODUCTS),
        saveProducts: list => write(KEY_PRODUCTS, list),
        findProduct(uid) {
            const target = normalizeUid(uid);
            return this.getProducts().find(p => normalizeUid(p.uid) === target) || null;
        },
        addProduct(product) {
            const list = this.getProducts();
            list.unshift({ ...product, uid: normalizeUid(product.uid) });
            this.saveProducts(list);
        },
        removeProduct(uid) {
            const target = normalizeUid(uid);
            this.saveProducts(this.getProducts().filter(p => normalizeUid(p.uid) !== target));
            const claims = read(KEY_CLAIMS, {});
            delete claims[target];
            write(KEY_CLAIMS, claims);
        },

        // --- Status klaim per kain: lunas di kasir, pemilik, riwayat ---
        getClaim(uid) {
            const claims = read(KEY_CLAIMS, {});
            return claims[normalizeUid(uid)] || { paid: false, owner: null, history: [] };
        },
        saveClaim(uid, claim) {
            const claims = read(KEY_CLAIMS, {});
            claims[normalizeUid(uid)] = claim;
            write(KEY_CLAIMS, claims);
        },

        // --- Pembukuan keuangan merchant ---
        getFinance: () => read(KEY_FINANCE, DEFAULT_FINANCE),
        saveFinance: list => write(KEY_FINANCE, list),

        // --- Akun merchant & sesi login (simulasi, tanpa server) ---
        getAccounts: () => [DEMO_ACCOUNT, ...read(KEY_ACCOUNTS, [])],
        findAccount(username) {
            const target = String(username || '').trim().toLowerCase();
            return this.getAccounts().find(a => a.username.toLowerCase() === target) || null;
        },
        // Mengembalikan false kalau username (email) sudah dipakai.
        registerAccount(account) {
            if (this.findAccount(account.username)) return false;
            const list = read(KEY_ACCOUNTS, []);
            list.push({ ...account, username: account.username.trim().toLowerCase() });
            write(KEY_ACCOUNTS, list);
            return true;
        },
        // Mengembalikan akun kalau cocok, null kalau salah.
        login(username, password) {
            const account = this.findAccount(username);
            if (!account || account.password !== password) return null;
            write(KEY_SESSION, { username: account.username, name: this.getProfile(account.username).name });
            return account;
        },
        getSession: () => read(KEY_SESSION, null),
        logout: () => localStorage.removeItem(KEY_SESSION),

        // --- Profil merchant: nama toko, logo, deskripsi, nomor WhatsApp ---
        getProfile(username) {
            const key = String(username || 'admin').toLowerCase();
            const saved = read(KEY_PROFILES, {})[key];
            const account = this.findAccount(key);
            return {
                name: account?.name || 'Merchant SATRIA',
                kategori: 'Kriya & Kerajinan Kultural',
                deskripsi: '',
                whatsapp: '',
                logo: '',
                ...(DEFAULT_PROFILES[key] || {}),
                ...(saved || {})
            };
        },
        saveProfile(username, profile) {
            const key = String(username).toLowerCase();
            const all = read(KEY_PROFILES, {});
            all[key] = { ...this.getProfile(key), ...profile };
            write(KEY_PROFILES, all);
            // Nama di sesi ikut diperbarui supaya sidebar langsung berubah
            const session = this.getSession();
            if (session && session.username === key && profile.name) {
                write(KEY_SESSION, { ...session, name: profile.name });
            }
        },

        // --- Jumlah pemindaian per tag ---
        recordScan(uid) {
            const scans = read(KEY_SCANS, {});
            const key = normalizeUid(uid);
            scans[key] = (scans[key] || 0) + 1;
            write(KEY_SCANS, scans);
            return scans[key];
        },
        getScanCount: uid => read(KEY_SCANS, {})[normalizeUid(uid)] || 0,

        // --- Laporan dugaan batik palsu dari konsumen ---
        addReport(uid) {
            const reports = read(KEY_REPORTS, []);
            reports.unshift({ id: Date.now(), uid: normalizeUid(uid), time: new Date().toISOString(), status: 'baru' });
            write(KEY_REPORTS, reports);
        },
        getReports: () => read(KEY_REPORTS, []),
        markReportsRead() {
            write(KEY_REPORTS, read(KEY_REPORTS, []).map(r => ({ ...r, status: 'dibaca' })));
        },

        // Kembalikan semua data demo ke kondisi awal (sesi login tetap).
        resetAll() {
            [KEY_PRODUCTS, KEY_CLAIMS, KEY_FINANCE, KEY_ACCOUNTS, KEY_PROFILES, KEY_SCANS, KEY_REPORTS]
                .forEach(k => localStorage.removeItem(k));
        }
    };
})();
