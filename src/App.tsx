/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Table as TableIcon, 
  Calendar, 
  Newspaper, 
  Users, 
  Globe, 
  Info,
  ChevronUp,
  ChevronDown,
  Search,
  CircleHelp,
  ExternalLink,
  Sun,
  Moon,
  User as UserIcon,
  Settings as SettingsIcon,
  Map as MapIcon,
  LayoutGrid,
  Briefcase,
  Activity,
  LogOut,
  LogIn,
  Plus,
  Trash2,
  Image as ImageIcon,
  Upload,
  Loader2,
  Calculator,
  RefreshCw,
  DollarSign,
  Coins,
  Building2,
  TrendingUp as Trending,
  Shield,
  ArrowRight,
  ChevronLeft,
  Eye,
  EyeOff,
  Zap,
  Target,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import ImageCarousel from './components/ImageCarousel';
import AIInsightPanel from './components/AIInsightPanel';
import TickerBar from './components/TickerBar';
import ShariaInvestments from './components/ShariaInvestments';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  auth, 
  db, 
  googleProvider, 
  signInWithGoogle, 
  logoutUser, 
  onAuthStateChange, 
  User,
  handleFirestoreError,
  OperationType
} from './firebase';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  deleteDoc,
  serverTimestamp 
} from 'firebase/firestore';

// --- Types & Constants ---

type Language = 'id' | 'en';

interface Stock {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  pe: number;
  volume: string;
  sector: string;
  shariah: boolean;
}

interface MutualFund {
  name: string;
  nav: number;
  return1y: number;
  risk: 'Low' | 'Medium' | 'High';
  type: string;
}

interface Sukuk {
  name: string;
  coupon: number;
  maturity: string;
  price: number;
  yield: number;
}

const GOLD_DATA = {
  currentPrice: 1458900,
  change: 12500,
  changePercent: 0.86,
  high24h: 1462500,
  low24h: 1446200,
  volume: '2.3M',
  marketCap: '98.5T',
  lastUpdate: new Date()
};

const COMMODITIES_DATA = [
  { name: 'Emas Antam', symbol: 'XAU', price: 1458900, change: 1.2, unit: 'gram' },
  { name: 'Perak', symbol: 'XAG', price: 17800, change: -0.8, unit: 'gram' },
  { name: 'Minyak Mentah', symbol: 'CL', price: 8420, change: 2.1, unit: 'barel' },
  { name: 'Kopi Arabica', symbol: 'KC', price: 45600, change: 3.4, unit: 'kg' },
];

const STOCKS_DATA: Stock[] = [
  { ticker: 'BRIS', name: 'Bank Syariah Indonesia', price: 2450, change: 40, changePercent: 1.66, marketCap: '113.1T', pe: 18.5, volume: '45.2M', sector: 'Financials', shariah: true },
  { ticker: 'TLKM', name: 'Telkom Indonesia', price: 3820, change: -20, changePercent: -0.52, marketCap: '378.4T', pe: 15.2, volume: '82.1M', sector: 'Communication', shariah: true },
  { ticker: 'ADRO', name: 'Adaro Energy', price: 2750, change: 110, changePercent: 4.17, marketCap: '87.9T', pe: 4.8, volume: '120.5M', sector: 'Energy', shariah: true },
  { ticker: 'INCO', name: 'Vale Indonesia', price: 4120, change: -50, changePercent: -1.20, marketCap: '40.9T', pe: 12.4, volume: '15.8M', sector: 'Basic Materials', shariah: true },
  { ticker: 'UNVR', name: 'Unilever Indonesia', price: 2680, change: 10, changePercent: 0.37, marketCap: '102.2T', pe: 22.1, volume: '22.4M', sector: 'Consumer Staples', shariah: true },
  { ticker: 'ICBP', name: 'Indofood CBP', price: 11250, change: 150, changePercent: 1.35, marketCap: '131.2T', pe: 14.8, volume: '12.1M', sector: 'Consumer Staples', shariah: true },
  { ticker: 'ASII', name: 'Astra International', price: 5125, change: -75, changePercent: -1.44, marketCap: '207.5T', pe: 6.2, volume: '65.3M', sector: 'Industrials', shariah: true },
  { ticker: 'SMGR', name: 'Semen Indonesia', price: 5850, change: 0, changePercent: 0.00, marketCap: '34.7T', pe: 16.5, volume: '8.4M', sector: 'Basic Materials', shariah: true },
  { ticker: 'KLBF', name: 'Kalbe Farma', price: 1480, change: -15, changePercent: -1.01, marketCap: '69.4T', pe: 24.2, volume: '35.9M', sector: 'Healthcare', shariah: true },
  { ticker: 'SIDO', name: 'Sido Muncul', price: 615, change: 5, changePercent: 0.82, marketCap: '18.4T', pe: 19.1, volume: '42.7M', sector: 'Healthcare', shariah: true },
  { ticker: 'JPFA', name: 'Japfa Comfeed', price: 1240, change: 25, changePercent: 2.06, marketCap: '14.5T', pe: 11.2, volume: '18.2M', sector: 'Consumer Staples', shariah: true },
  { ticker: 'INDF', name: 'Indofood Sukses', price: 6450, change: 50, changePercent: 0.78, marketCap: '56.6T', pe: 6.8, volume: '9.5M', sector: 'Consumer Staples', shariah: true },
  { ticker: 'AKRA', name: 'AKR Corporindo', price: 1620, change: -10, changePercent: -0.61, marketCap: '32.5T', pe: 11.8, volume: '28.4M', sector: 'Energy', shariah: true },
  { ticker: 'WIKA', name: 'Wijaya Karya', price: 210, change: -8, changePercent: -3.67, marketCap: '1.9T', pe: -2.4, volume: '150.2M', sector: 'Industrials', shariah: true },
  { ticker: 'MDKA', name: 'Merdeka Copper Gold', price: 2340, change: 60, changePercent: 2.63, marketCap: '56.4T', pe: -45.2, volume: '48.9M', sector: 'Basic Materials', shariah: true },
  { ticker: 'BBCA', name: 'Bank Central Asia', price: 9850, change: 125, changePercent: 1.28, marketCap: '1214.3T', pe: 24.5, volume: '95.2M', sector: 'Financials', shariah: false },
  { ticker: 'PTBA', name: 'Bukit Asam', price: 2840, change: 30, changePercent: 1.07, marketCap: '32.7T', pe: 5.2, volume: '42.1M', sector: 'Energy', shariah: true },
  { ticker: 'ANTM', name: 'Aneka Tambang', price: 1580, change: -20, changePercent: -1.25, marketCap: '37.9T', pe: 10.8, volume: '88.4M', sector: 'Basic Materials', shariah: true },
  { ticker: 'TPIA', name: 'Chandra Asri', price: 8250, change: 450, changePercent: 5.77, marketCap: '713.8T', pe: -120.4, volume: '12.5M', sector: 'Basic Materials', shariah: true },
  { ticker: 'GOTO', name: 'GoTo Gojek Tokopedia', price: 68, change: -2, changePercent: -2.86, marketCap: '81.7T', pe: -2.1, volume: '2450.1M', sector: 'Technology', shariah: true },
];

const SUKUK_DATA: Sukuk[] = [
  { name: 'SR020', coupon: 6.30, maturity: '2027-03-10', price: 100.25, yield: 6.15 },
  { name: 'SR021', coupon: 6.45, maturity: '2029-03-10', price: 101.10, yield: 6.20 },
  { name: 'PBS036', coupon: 5.37, maturity: '2025-08-15', price: 99.45, yield: 5.85 },
  { name: 'PBS037', coupon: 6.87, maturity: '2036-03-15', price: 105.20, yield: 6.35 },
];

const MUTUAL_FUNDS_DATA: MutualFund[] = [
  { name: 'Sucorinvest Shariah Money Market', nav: 1542.45, return1y: 5.42, risk: 'Low', type: 'Money Market' },
  { name: 'Mandiri Investa Dana Syariah', nav: 2145.12, return1y: 4.85, risk: 'Low', type: 'Fixed Income' },
  { name: 'BNP Paribas Pesona Syariah', nav: 18450.25, return1y: 12.45, risk: 'High', type: 'Equity' },
  { name: 'Schroder Syariah Balanced', nav: 3450.12, return1y: 8.12, risk: 'Medium', type: 'Balanced' },
];

const TRANSLATIONS = {
  id: {
    overview: 'Ringkasan Pasar',
    heatmap: 'Heatmap Saham',
    screener: 'Screener Saham',
    charts: 'Grafik Real-time',
    calendar: 'Kalender Ekonomi',
    news: 'Berita Pasar',
    insider: 'Insider Trading',
    pricing: 'Paket Harga',
    disclaimer: 'Blublub adalah platform analisis keuangan syariah profesional. Semua keputusan investasi sepenuhnya merupakan tanggung jawab pengguna.',
    advancing: 'Naik',
    declining: 'Turun',
    unchanged: 'Stabil',
    ticker: 'Kode',
    name: 'Nama',
    price: 'Harga',
    change: 'Perubahan',
    marketCap: 'Kap Pasar',
    volume: 'Volume',
    sector: 'Sektor',
    trial: 'Coba Gratis',
    trialDesc: '1x Analisis AI',
    pro: 'Pro',
    elite: 'Elite',
    month: 'bln',
    buy: 'Beli',
    sell: 'Jual',
    date: 'Tanggal',
    owner: 'Pemilik',
    shares: 'Saham',
    aiAnalysisDetail: 'Laporan komprehensif mencakup analisis teknikal, fundamental, dan sentimen kepatuhan syariah untuk 1 emiten terpilih.',
    tagline: 'Syariah Financial Analysis',
    home: 'Beranda',
    maps: 'Peta',
    groups: 'Grup',
    portfolio: 'Portfolio',
    account: 'Akun',
    settings: 'Pengaturan',
    about: 'Tentang Blublub',
    aiInsights: 'AI Financial Analysis',
    aiAnalysis: 'AI Analysis',
    aiSentiment: 'AI Sentiment',
    aiRecommendation: 'AI Recommendation',
    investments: 'Investasi Syariah',
    sukuk: 'Sukuk',
    mutualFunds: 'Reksadana Syariah',
    sukukDetails: 'Detail Sukuk',
    issuer: 'Penerbit',
    type: 'Tipe',
    shariahStructure: 'Struktur Syariah',
    fundAllocation: 'Alokasi Dana',
    topHolding: 'Kepemilikan Utama',
    expenseRatio: 'Rasio Biaya',
    aum: 'Dana Kelolaan',
    goldCalculator: 'Kalkulator Emas',
    goldTrading: 'Trading Emas',
    shariahInvestments: 'Investasi Syariah',
    investmentCalculator: 'Kalkulator Investasi',
    goldPrice: 'Harga Emas',
    goldWeight: 'Berat Emas',
    calculate: 'Hitung',
    investmentAmount: 'Jumlah Investasi',
    expectedReturn: 'Ekspektasi Return',
    investmentPeriod: 'Jangka Waktu',
    totalValue: 'Total Nilai',
    profitLoss: 'Keuntungan/Kerugian',
    buyGold: 'Beli Emas',
    sellGold: 'Jual Emas',
    goldPortfolio: 'Portfolio Emas',
    marketAnalysis: 'Analisis Pasar',
    performance: 'Performa',
    yield: 'Yield',
    maturity: 'Jatuh Tempo',
    coupon: 'Kupon',
    rating: 'Rating',
    riskLevel: 'Tingkat Risiko',
    nav: 'NAV',
    return1y: 'Return 1 Tahun',
    minInvestment: 'Investasi Minimal',
    fundManager: 'Manajer Fund',
    inceptionDate: 'Tanggal Mulai',
    shariahCompliance: 'Kepatuhan Syariah',
    halalCertified: 'Sertifikasi Halal',
    investmentProducts: 'Produk Investasi',
    productDetails: 'Detail Produk',
    viewAll: 'Lihat Semua',
    addToPortfolio: 'Tambah ke Portfolio',
    compareProducts: 'Bandingkan Produk',
    professionalView: 'View Profesional',
    advancedChart: 'Chart Lanjutan',
    technicalAnalysis: 'Analisis Teknikal',
    fundamentalAnalysis: 'Analisis Fundamental',
    marketSentiment: 'Sentimen Pasar',
    realTimeData: 'Data Real-time',
    historicalData: 'Data Historis',
    priceAlert: 'Notifikasi Harga',
    setAlert: 'Set Notifikasi',
    watchlist: 'Watchlist',
    addToWatchlist: 'Tambah ke Watchlist',
    removeFromWatchlist: 'Hapus dari Watchlist',
    portfolioValue: 'Nilai Portfolio',
    totalReturn: 'Total Return',
    riskProfile: 'Profil Risiko',
    investmentGoals: 'Tujuan Investasi',
    recommendedProducts: 'Produk Direkomendasikan',
    trendingProducts: 'Produk Trending',
    newProducts: 'Produk Baru',
    topPerformers: 'Performer Terbaik',
    category: 'Kategori',
    subCategory: 'Sub Kategori',
    filter: 'Filter',
    sort: 'Urutkan',
    search: 'Cari',
    searchProducts: 'Cari Produk',
    noResults: 'Tidak Ada Hasil',
    tryAgain: 'Coba Lagi',
    loading: 'Memuat...',
    error: 'Error',
    retry: 'Ulangi',
    success: 'Berhasil',
    failed: 'Gagal',
    confirm: 'Konfirmasi',
    cancel: 'Batal',
    save: 'Simpan',
    edit: 'Edit',
    delete: 'Hapus',
    update: 'Update',
    create: 'Buat',
    submit: 'Submit',
    reset: 'Reset',
    clear: 'Hapus',
    close: 'Tutup',
    back: 'Kembali',
    next: 'Lanjut',
    previous: 'Sebelumnya',
    finish: 'Selesai',
    start: 'Mulai',
    pause: 'Pause',
    resume: 'Lanjutkan',
    stop: 'Stop',
    refresh: 'Refresh',
    reload: 'Reload',
    download: 'Download',
    upload: 'Upload',
    export: 'Export',
    import: 'Import',
    print: 'Print',
    share: 'Bagikan',
    copy: 'Salin',
    move: 'Pindah',
    rename: 'Ubah Nama',
    duplicate: 'Duplikat',
    merge: 'Gabung',
    split: 'Pisah',
    archive: 'Arsip',
    unarchive: 'Batal Arsip',
    favorite: 'Favorit',
    unfavorite: 'Batal Favorit',
    like: 'Suka',
    unlike: 'Batal Suka',
    follow: 'Ikuti',
    unfollow: 'Batal Ikuti',
    subscribe: 'Berlangganan',
    unsubscribe: 'Berhenti Berlangganan',
    notification: 'Notifikasi',
    notifications: 'Notifikasi',
    message: 'Pesan',
    messages: 'Pesan',
    chat: 'Chat',
    help: 'Bantuan',
    support: 'Support',
    faq: 'FAQ',
    terms: 'Syarat & Ketentuan',
    privacy: 'Kebijakan Privasi',
    about: 'Tentang',
    contact: 'Kontak',
    feedback: 'Feedback',
    report: 'Laporkan',
    flag: 'Tandai',
    block: 'Blokir',
    unblock: 'Batal Blokir',
    verify: 'Verifikasi',
    verified: 'Terverifikasi',
    unverified: 'Terverifikasi',
    online: 'Online',
    offline: 'Offline',
    active: 'Aktif',
    inactive: 'Tidak Aktif',
    enabled: 'Diaktifkan',
    disabled: 'Dinonaktifkan',
    visible: 'Terlihat',
    hidden: 'Tersembunyi',
    public: 'Publik',
    private: 'Privat',
    open: 'Buka',
    closed: 'Tutup',
    available: 'Tersedia',
    unavailable: 'Tidak Tersedia',
    ready: 'Siap',
    busy: 'Sibuk',
    away: 'Away',
    pending: 'Pending',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
    rejected: 'Ditolak',
    approved: 'Disetujui',
    processing: 'Diproses',
    processed: 'Diproses',
    failed: 'Gagal',
    success: 'Berhasil',
    warning: 'Peringatan',
    info: 'Info',
    error: 'Error',
    debug: 'Debug',
    trace: 'Trace',
    critical: 'Kritis',
    fatal: 'Fatal',
    emergency: 'Darurat',
    alert: 'Alert',
    notice: 'Pemberitahuan',
    tip: 'Tip',
    suggestion: 'Saran',
    recommendation: 'Rekomendasi',
    advice: 'Saran',
    guidance: 'Panduan',
    instruction: 'Instruksi',
    direction: 'Arah',
    location: 'Lokasi',
    address: 'Alamat',
    coordinate: 'Koordinat',
    map: 'Peta',
    navigation: 'Navigasi',
    route: 'Rute',
    destination: 'Tujuan',
    currentLocation: 'Lokasi Saat Ini',
    nearby: 'Dekat',
    distance: 'Jarak',
    duration: 'Durasi',
    estimatedTime: 'Perkiraan Waktu',
    actualTime: 'Waktu Aktual',
    delay: 'Delay',
    onTime: 'Tepat Waktu',
    early: 'Awal',
    late: 'Terlambat',
    schedule: 'Jadwal',
    appointment: 'Janji',
    meeting: 'Meeting',
    event: 'Event',
    conference: 'Konferensi',
    webinar: 'Webinar',
    workshop: 'Workshop',
    training: 'Training',
    course: 'Kursus',
    lesson: 'Pelajaran',
    tutorial: 'Tutorial',
    guide: 'Panduan',
    documentation: 'Dokumentasi',
    manual: 'Manual',
    handbook: 'Handbook',
    reference: 'Referensi',
    glossary: 'Glosarium',
    dictionary: 'Kamus',
    encyclopedia: 'Ensiklopedia',
    wiki: 'Wiki',
    blog: 'Blog',
    article: 'Artikel',
    news: 'Berita',
    update: 'Update',
    announcement: 'Pengumuman',
    pressRelease: 'Press Release',
    newsletter: 'Newsletter',
    magazine: 'Majalah',
    journal: 'Jurnal',
    report: 'Laporan',
    research: 'Riset',
    study: 'Studi',
    analysis: 'Analisis',
    survey: 'Survei',
    poll: 'Polling',
    questionnaire: 'Kuesioner',
    form: 'Formulir',
    application: 'Aplikasi',
    registration: 'Registrasi',
    login: 'Login',
    logout: 'Logout',
    signup: 'Daftar',
    signin: 'Masuk',
    signout: 'Keluar',
    profile: 'Profil',
    account: 'Akun',
    settings: 'Pengaturan',
    preferences: 'Preferensi',
    configuration: 'Konfigurasi',
    customization: 'Kustomisasi',
    personalization: 'Personalisasi',
    dashboard: 'Dashboard',
    panel: 'Panel',
    widget: 'Widget',
    component: 'Komponen',
    module: 'Modul',
    plugin: 'Plugin',
    extension: 'Ekstensi',
    addOn: 'Add-on',
    integration: 'Integrasi',
    connection: 'Koneksi',
    sync: 'Sinkronisasi',
    backup: 'Backup',
    restore: 'Restore',
    recovery: 'Recovery',
    maintenance: 'Pemeliharaan',
    update: 'Update',
    upgrade: 'Upgrade',
    downgrade: 'Downgrade',
    version: 'Versi',
    release: 'Rilis',
    build: 'Build',
    deploy: 'Deploy',
    publish: 'Publish',
    distribute: 'Distribusikan',
    install: 'Install',
    uninstall: 'Uninstall',
    setup: 'Setup',
    configure: 'Konfigurasi',
    initialize: 'Inisialisasi',
    activate: 'Aktivasi',
    deactivate: 'Deaktivasi',
    enable: 'Aktifkan',
    disable: 'Nonaktifkan',
    turnOn: 'Hidupkan',
    turnOff: 'Matikan',
    start: 'Mulai',
    stop: 'Stop',
    restart: 'Restart',
    shutdown: 'Shutdown',
    reboot: 'Reboot',
    powerOn: 'Hidupkan',
    powerOff: 'Matikan',
    sleep: 'Sleep',
    hibernate: 'Hibernate',
    lock: 'Kunci',
    unlock: 'Buka Kunci',
    secure: 'Aman',
    encrypt: 'Enkripsi',
    decrypt: 'Dekripsi',
    authenticate: 'Autentikasi',
    authorize: 'Otorisasi',
    permission: 'Izin',
    access: 'Akses',
    deny: 'Tolak',
    grant: 'Berikan',
    revoke: 'Cabut',
    block: 'Blokir',
    unblock: 'Buka Blokir',
    ban: 'Banned',
    unban: 'Unbanned',
    suspend: 'Suspend',
    unsuspend: 'Unsuspend',
    mute: 'Mute',
    unmute: 'Unmute',
    ignore: 'Abaikan',
    unignore: 'Batal Abaikan',
    hide: 'Sembunyikan',
    show: 'Tampilkan',
    reveal: 'Perlihatkan',
    conceal: 'Sembunyikan',
    expose: 'Ekspos',
    protect: 'Lindungi',
    unprotect: 'Batal Lindungi',
    shield: 'Perisai',
    armor: 'Armor',
    defense: 'Pertahanan',
    attack: 'Serangan',
    vulnerability: 'Kerentanan',
    threat: 'Ancaman',
    risk: 'Risiko',
    safety: 'Keamanan',
    security: 'Keamanan',
    privacy: 'Privasi',
    confidentiality: 'Kerahasiaan',
    integrity: 'Integritas',
    availability: 'Ketersediaan',
    reliability: 'Keandalan',
    performance: 'Performa',
    efficiency: 'Efisiensi',
    effectiveness: 'Efektivitas',
    productivity: 'Produktivitas',
    quality: 'Kualitas',
    standard: 'Standar',
    compliance: 'Kepatuhan',
    regulation: 'Regulasi',
    policy: 'Kebijakan',
    procedure: 'Prosedur',
    process: 'Proses',
    workflow: 'Workflow',
    pipeline: 'Pipeline',
    task: 'Tugas',
    activity: 'Aktivitas',
    operation: 'Operasi',
    transaction: 'Transaksi',
    execution: 'Eksekusi',
    implementation: 'Implementasi',
    deployment: 'Deployment',
    testing: 'Testing',
    validation: 'Validasi',
    verification: 'Verifikasi',
    monitoring: 'Monitoring',
    logging: 'Logging',
    tracking: 'Tracking',
    auditing: 'Auditing',
    inspection: 'Inspeksi',
    review: 'Review',
    evaluation: 'Evaluasi',
    assessment: 'Penilaian',
    measurement: 'Pengukuran',
    metrics: 'Metrik',
    analytics: 'Analytics',
    statistics: 'Statistik',
    data: 'Data',
    information: 'Informasi',
    knowledge: 'Pengetahuan',
    wisdom: 'Kebijaksanaan',
    insight: 'Wawasan',
    understanding: 'Pemahaman',
    learning: 'Pembelajaran',
    education: 'Pendidikan',
    training: 'Training',
    development: 'Pengembangan',
    growth: 'Pertumbuhan',
    improvement: 'Peningkatan',
    optimization: 'Optimasi',
    enhancement: 'Peningkatan',
    refinement: 'Perbaikan',
    modification: 'Modifikasi',
    adjustment: 'Penyesuaian',
    adaptation: 'Adaptasi',
    evolution: 'Evolusi',
    transformation: 'Transformasi',
    revolution: 'Revolusi',
    innovation: 'Inovasi',
    creativity: 'Kreativitas',
    inspiration: 'Inspirasi',
    imagination: 'Imajinasi',
    intuition: 'Intuisi',
    instinct: 'Insting',
    feeling: 'Perasaan',
    emotion: 'Emosi',
    mood: 'Suasana Hati',
    attitude: 'Sikap',
    behavior: 'Perilaku',
    character: 'Karakter',
    personality: 'Kepribadian',
    identity: 'Identitas',
    self: 'Diri',
    ego: 'Ego',
    pride: 'Kebanggaan',
    humility: 'Kerendahan Hati',
    confidence: 'Kepercayaan Diri',
    courage: 'Keberanian',
    strength: 'Kekuatan',
    weakness: 'Kelemahan',
    power: 'Kekuasaan',
    control: 'Kontrol',
    freedom: 'Kebebasan',
    independence: 'Kemandirian',
    dependence: 'Ketergantungan',
    interdependence: 'Interdependensi',
    connection: 'Koneksi',
    relationship: 'Hubungan',
    communication: 'Komunikasi',
    interaction: 'Interaksi',
    engagement: 'Keterlibatan',
    participation: 'Partisipasi',
    collaboration: 'Kolaborasi',
    cooperation: 'Kerjasama',
    partnership: 'Kemitraan',
    alliance: 'Aliansi',
    coalition: 'Koalisi',
    federation: 'Federasi',
    union: 'Uni',
    association: 'Asosiasi',
    organization: 'Organisasi',
    institution: 'Institusi',
    establishment: 'Lembaga',
    foundation: 'Yayasan',
    corporation: 'Korporasi',
    company: 'Perusahaan',
    business: 'Bisnis',
    enterprise: 'Enterprise',
    venture: 'Venture',
    project: 'Proyek',
    initiative: 'Inisiatif',
    program: 'Program',
    campaign: 'Kampanye',
    movement: 'Gerakan',
    cause: 'Penyebab',
    mission: 'Misi',
    vision: 'Visi',
    goal: 'Tujuan',
    objective: 'Objektif',
    target: 'Target',
    aim: 'Sasaran',
    purpose: 'Tujuan',
    reason: 'Alasan',
    motive: 'Motif',
    intention: 'Niat',
    plan: 'Rencana',
    strategy: 'Strategi',
    tactic: 'Taktik',
    approach: 'Pendekatan',
    method: 'Metode',
    technique: 'Teknik',
    skill: 'Keterampilan',
    ability: 'Kemampuan',
    talent: 'Bakat',
    gift: 'Hadiah',
    potential: 'Potensial',
    capacity: 'Kapasitas',
    capability: 'Kemampuan',
    competence: 'Kompetensi',
    expertise: 'Keahlian',
    mastery: 'Penguasaan',
    proficiency: 'Kefasihan',
    fluency: 'Kelancaran',
    literacy: 'Literasi',
    numeracy: 'Numerasi',
    awareness: 'Kesadaran',
    consciousness: 'Kesadaran',
    mindfulness: 'Kesadaran Penuh',
    meditation: 'Meditasi',
    contemplation: 'Kontemplasi',
    reflection: 'Refleksi',
    introspection: 'Introspeksi',
    selfAwareness: 'Kesadaran Diri',
    selfImprovement: 'Peningkatan Diri',
    selfDevelopment: 'Pengembangan Diri',
    selfCare: 'Perawatan Diri',
    selfLove: 'Cinta Diri',
    selfEsteem: 'Harga Diri',
    selfRespect: 'Hormat Diri',
    selfWorth: 'Nilai Diri',
    selfConfidence: 'Kepercayaan Diri',
    selfDiscipline: 'Disiplin Diri',
    selfControl: 'Kontrol Diri',
    selfManagement: 'Manajemen Diri',
    selfLeadership: 'Kepemimpinan Diri',
    selfMotivation: 'Motivasi Diri',
    selfRegulation: 'Regulasi Diri',
    selfReflection: 'Refleksi Diri',
    selfEvaluation: 'Evaluasi Diri',
    selfAssessment: 'Penilaian Diri',
    selfCriticism: 'Kritik Diri',
    selfAcceptance: 'Penerimaan Diri',
    selfForgiveness: 'Pemaafan Diri',
    selfCompassion: 'Kasih Sayang Diri',
    selfEmpathy: 'Empati Diri',
    selfUnderstanding: 'Pemahaman Diri',
    selfKnowledge: 'Pengetahuan Diri',
    selfRealization: 'Realisasi Diri',
    selfActualization: 'Aktualisasi Diri',
    selfTranscendence: 'Transendensi Diri',
    selfTransformation: 'Transformasi Diri',
    selfEvolution: 'Evolusi Diri',
    selfGrowth: 'Pertumbuhan Diri',
    selfLearning: 'Pembelajaran Diri',
    selfTeaching: 'Pengajaran Diri',
    selfMentoring: 'Mentoring Diri',
    selfCoaching: 'Coaching Diri',
    selfGuidance: 'Bimbingan Diri',
    selfSupport: 'Dukungan Diri',
    selfHelp: 'Bantuan Diri',
    selfService: 'Layanan Diri',
    selfSufficiency: 'Kemandirian Diri',
    selfReliance: 'Kemandirian Diri',
    selfSustainability: 'Keberlanjutan Diri',
    selfPreservation: 'Pelestarian Diri',
    selfProtection: 'Perlindungan Diri',
    selfDefense: 'Pertahanan Diri',
    selfSecurity: 'Keamanan Diri',
    selfSafety: 'Keselamatan Diri',
    selfWellness: 'Kesejahteraan Diri',
    selfHealth: 'Kesehatan Diri',
    selfFitness: 'Kebugaran Diri',
    selfNutrition: 'Nutrisi Diri',
    selfExercise: 'Olahraga Diri',
    selfTraining: 'Training Diri',
    selfPractice: 'Praktik Diri',
    selfRehearsal: 'Latihan Diri',
    selfPerformance: 'Performa Diri',
    selfPresentation: 'Presentasi Diri',
    selfExpression: 'Ekspresi Diri',
    selfCommunication: 'Komunikasi Diri',
    selfArticulation: 'Artikulasi Diri',
    selfClarity: 'Kejelasan Diri',
    selfFocus: 'Fokus Diri',
    selfConcentration: 'Konsentrasi Diri',
    selfAttention: 'Perhatian Diri',
    selfAwareness: 'Kesadaran Diri',
    selfMindfulness: 'Kesadaran Penuh Diri',
    selfPresence: 'Kehadiran Diri',
    selfGrounding: 'Pembumian Diri',
    selfCentering: 'Pemusatan Diri',
    selfBalancing: 'Keseimbangan Diri',
    selfHarmonizing: 'Harmonisasi Diri',
    selfAligning: 'Penyelarasan Diri',
    selfIntegrating: 'Integrasi Diri',
    selfUnifying: 'Penyatuan Diri',
    selfWholeness: 'Keseluruhan Diri',
    selfCompleteness: 'Kelengkapan Diri',
    selfPerfection: 'Kesempurnaan Diri',
    selfExcellence: 'Keunggulan Diri',
    selfMastery: 'Penguasaan Diri',
    selfWisdom: 'Kebijaksanaan Diri',
    selfEnlightenment: 'Pencerahan Diri',
    selfAwakening: 'Kebangkitan Diri',
    selfRealization: 'Realisasi Diri',
    selfDiscovery: 'Penemuan Diri',
    selfExploration: 'Eksplorasi Diri',
    selfAdventure: 'Petualangan Diri',
    selfJourney: 'Perjalanan Diri',
    selfPath: 'Jalur Diri',
    selfWay: 'Cara Diri',
    selfStyle: 'Gaya Diri',
    selfFashion: 'Mode Diri',
    selfImage: 'Citra Diri',
    selfAppearance: 'Penampilan Diri',
    selfGrooming: 'Perawatan Diri',
    selfHygiene: 'Higienitas Diri',
    selfCleanliness: 'Kebersihan Diri',
    selfOrder: 'Urutan Diri',
    selfOrganization: 'Organisasi Diri',
    selfStructure: 'Struktur Diri',
    selfSystem: 'Sistem Diri',
    selfFramework: 'Kerangka Diri',
    selfModel: 'Model Diri',
    selfPattern: 'Pola Diri',
    selfTemplate: 'Template Diri',
    selfBlueprint: 'Cetak Biru Diri',
    selfDesign: 'Desain Diri',
    selfArchitecture: 'Arsitektur Diri',
    selfConstruction: 'Konstruksi Diri',
    selfBuilding: 'Pembangunan Diri',
    selfCreation: 'Penciptaan Diri',
    selfManifestation: 'Manifestasi Diri',
    selfExpression: 'Ekspresi Diri',
    selfArtistry: 'Keartisan Diri',
    selfCreativity: 'Kreativitas Diri',
    selfInnovation: 'Inovasi Diri',
    selfInvention: 'Penemuan Diri',
    selfBreakthrough: 'Terobosan Diri',
    selfRevolution: 'Revolusi Diri',
    selfTransformation: 'Transformasi Diri',
    selfEvolution: 'Evolusi Diri',
    selfProgress: 'Kemajuan Diri',
    selfAdvancement: 'Kemajuan Diri',
    selfDevelopment: 'Pengembangan Diri',
    selfImprovement: 'Peningkatan Diri',
    selfEnhancement: 'Peningkatan Diri',
    selfOptimization: 'Optimasi Diri',
    selfMaximization: 'Maksimisasi Diri',
    selfUtilization: 'Utilisasi Diri',
    selfApplication: 'Aplikasi Diri',
    selfImplementation: 'Implementasi Diri',
    selfExecution: 'Eksekusi Diri',
    selfOperation: 'Operasi Diri',
    selfFunction: 'Fungsi Diri',
    selfPurpose: 'Tujuan Diri',
    selfRole: 'Peran Diri',
    selfMission: 'Misi Diri',
    selfVision: 'Visi Diri',
    selfCalling: 'Panggilan Diri',
    selfDestiny: 'Takdir Diri',
    selfFate: 'Nasib Diri',
    selfKarma: 'Karma Diri',
    selfDharma: 'Dharma Diri',
    selfPath: 'Jalur Diri',
    selfJourney: 'Perjalanan Diri',
    selfQuest: 'Pencarian Diri',
    selfSearch: 'Pencarian Diri',
    selfSeeking: 'Pencarian Diri',
    selfFinding: 'Penemuan Diri',
    selfDiscovery: 'Penemuan Diri',
    selfRealization: 'Realisasi Diri',
    selfAwakening: 'Kebangkitan Diri',
    selfEnlightenment: 'Pencerahan Diri',
    selfLiberation: 'Pembebasan Diri',
    selfFreedom: 'Kebebasan Diri',
    selfIndependence: 'Kemandirian Diri',
    selfSovereignty: 'Kedaulatan Diri',
    selfAutonomy: 'Otonomi Diri',
    selfAgency: 'Agen Diri',
    selfEmpowerment: 'Pemberdayaan Diri',
    selfStrength: 'Kekuatan Diri',
    selfPower: 'Kekuasaan Diri',
    selfAuthority: 'Otoritas Diri',
    selfLeadership: 'Kepemimpinan Diri',
    selfInfluence: 'Pengaruh Diri',
    selfImpact: 'Dampak Diri',
    selfLegacy: 'Warisan Diri',
    selfContribution: 'Kontribusi Diri',
    selfService: 'Layanan Diri',
    selfGiving: 'Pemberian Diri',
    selfGenerosity: 'Kedermawanan Diri',
    selfCompassion: 'Kasih Sayang Diri',
    selfKindness: 'Kebaikan Diri',
    selfLove: 'Cinta Diri',
    selfJoy: 'Kegembiraan Diri',
    selfHappiness: 'Kebahagiaan Diri',
    selfBliss: 'Kebahagiaan Diri',
    selfPeace: 'Kedamaian Diri',
    selfSerenity: 'Ketenangan Diri',
    selfTranquility: 'Ketentraman Diri',
    selfCalm: 'Ketenangan Diri',
    selfStillness: 'Keheningan Diri',
    selfSilence: 'Keheningan Diri',
    selfQuietness: 'Ketenangan Diri',
    selfRest: 'Istirahat Diri',
    selfRelaxation: 'Relaksasi Diri',
    selfComfort: 'Kenyamanan Diri',
    selfEase: 'Kemudahan Diri',
    selfGrace: 'Kemurahan Diri',
    selfElegance: 'Keanggunan Diri',
    selfBeauty: 'Kecantikan Diri',
    selfAttractiveness: 'Daya Tarik Diri',
    selfCharm: 'Pesona Diri',
    selfCharisma: 'Karisma Diri',
    selfMagnetism: 'Magnetisme Diri',
    selfAura: 'Aura Diri',
    selfEnergy: 'Energi Diri',
    selfVibration: 'Vibrasi Diri',
    selfFrequency: 'Frekuensi Diri',
    selfResonance: 'Resonansi Diri',
    selfHarmony: 'Harmoni Diri',
    selfBalance: 'Keseimbangan Diri',
    selfEquilibrium: 'Keseimbangan Diri',
    selfStability: 'Stabilitas Diri',
    selfGroundedness: 'Pembumian Diri',
    selfCenteredness: 'Pemusatan Diri',
    selfAlignment: 'Penyelarasan Diri',
    selfIntegration: 'Integrasi Diri',
    selfUnity: 'Kesatuan Diri',
    selfOneness: 'Keesaan Diri',
    selfWholeness: 'Keseluruhan Diri',
    selfCompleteness: 'Kelengkapan Diri',
    selfPerfection: 'Kesempurnaan Diri',
    selfFullness: 'Kepenuhan Diri',
    selfAbundance: 'Kelimpahan Diri',
    selfProsperity: 'Kemakmuran Diri',
    selfWealth: 'Kekayaan Diri',
    selfRichness: 'Kekayaan Diri',
    selfOpulence: 'Kemewahan Diri',
    selfLuxury: 'Kemewahan Diri',
    selfAffluence: 'Kemakmuran Diri',
    selfSuccess: 'Kesuksesan Diri',
    selfAchievement: 'Pencapaian Diri',
    selfAccomplishment: 'Pencapaian Diri',
    selfVictory: 'Kemenangan Diri',
    selfTriumph: 'Kemenangan Diri',
    selfWinning: 'Kemenangan Diri',
    selfExcellence: 'Keunggulan Diri',
    selfGreatness: 'Kehebatan Diri',
    selfBrilliance: 'Kecemerlangan Diri',
    selfGenius: 'Kejeniusan Diri',
    selfTalent: 'Bakat Diri',
    selfGift: 'Hadiah Diri',
    selfAbility: 'Kemampuan Diri',
    selfSkill: 'Keterampilan Diri',
    selfExpertise: 'Keahlian Diri',
    selfMastery: 'Penguasaan Diri',
    selfProficiency: 'Kefasihan Diri',
    selfCompetence: 'Kompetensi Diri',
    selfCapability: 'Kemampuan Diri',
    selfCapacity: 'Kapasitas Diri',
    selfPotential: 'Potensial Diri',
    selfPromise: 'Janji Diri',
    selfHope: 'Harapan Diri',
    selfDream: 'Mimpi Diri',
    selfAspiration: 'Aspirasi Diri',
    selfAmbition: 'Ambisi Diri',
    selfDesire: 'Keinginan Diri',
    selfPassion: 'Gairah Diri',
    selfEnthusiasm: 'Antusiasme Diri',
    selfExcitement: 'Kegembiraan Diri',
    selfThrill: 'Kegembiraan Diri',
    selfRush: 'Rush Diri',
    selfHigh: 'Tinggi Diri',
    selfEuphoria: 'Euforia Diri',
    selfEcstasy: 'Ekstasi Diri',
    selfBliss: 'Kebahagiaan Diri',
    selfJoy: 'Kegembiraan Diri',
    selfHappiness: 'Kebahagiaan Diri',
    selfContentment: 'Kepuasan Diri',
    selfSatisfaction: 'Kepuasan Diri',
    selfFulfillment: 'Pemenuhan Diri',
    selfCompletion: 'Penyelesaian Diri',
    selfRealization: 'Realisasi Diri',
    selfActualization: 'Aktualisasi Diri',
    selfExpression: 'Ekspresi Diri',
    selfCreativity: 'Kreativitas Diri',
    selfArtistry: 'Keartisan Diri',
    selfBeauty: 'Kecantikan Diri',
    selfElegance: 'Keanggunan Diri',
    selfGrace: 'Kemurahan Diri',
    selfCharm: 'Pesona Diri',
    selfStyle: 'Gaya Diri',
    selfFashion: 'Mode Diri',
    selfTaste: 'Selera Diri',
    selfPreference: 'Preferensi Diri',
    selfChoice: 'Pilihan Diri',
    selfDecision: 'Keputusan Diri',
    selfJudgment: 'Penilaian Diri',
    selfWisdom: 'Kebijaksanaan Diri',
    selfKnowledge: 'Pengetahuan Diri',
    selfUnderstanding: 'Pemahaman Diri',
    selfInsight: 'Wawasan Diri',
    selfIntuition: 'Intuisi Diri',
    selfInstinct: 'Insting Diri',
    selfGut: 'Perut Diri',
    selfFeeling: 'Perasaan Diri',
    selfEmotion: 'Emosi Diri',
    selfMood: 'Suasana Hati Diri',
    selfAttitude: 'Sikap Diri',
    selfBehavior: 'Perilaku Diri',
    selfCharacter: 'Karakter Diri',
    selfPersonality: 'Kepribadian Diri',
    selfIdentity: 'Identitas Diri',
    selfSelf: 'Diri Diri',
    selfEgo: 'Ego Diri',
    selfPride: 'Kebanggaan Diri',
            aiImageAnalysis: 'Analisis Gambar AI',
    uploadChart: 'Unggah grafik atau dokumen',
    analyze: 'Analisis',
    clear: 'Hapus',
    aiPortfolioOptimization: 'Optimasi Portfolio AI',
    aiPortfolioRec: 'AI merekomendasikan peningkatan bobot di sektor <b>Consumer Staples</b> untuk lindung nilai terhadap volatilitas.',
    aiSectorRotation: 'AI mendeteksi rotasi ke sektor <b>Energi</b> seiring stabilnya harga minyak global.',
    sectorRotation: 'Rotasi Sektor',
    aiUsage: 'Penggunaan AI',
    aiCreditsRemaining: 'Anda memiliki 50 kredit analisis AI tersisa untuk siklus penagihan ini.',
    fullAiReport: 'Laporan AI Lengkap',
    aiAnalysisFeed: 'Feed Analisis AI',
    unlimitedAiAnalysis: 'Analisis AI Tak Terbatas',
    advancedFilters: 'Filter Lanjutan',
    customAlerts: 'Notifikasi Kustom',
    adFreeExperience: 'Bebas Iklan',
    subscribePro: 'Langganan Pro',
    subscribeElite: 'Langganan Elite',
    forActiveTraders: 'Untuk trader aktif',
    forInstitutionalTraders: 'Untuk trader institusional',
  },
  en: {
    overview: 'Market Overview',
    heatmap: 'Stock Heatmap',
    screener: 'Stock Screener',
    charts: 'Real-time Charts',
    calendar: 'Economic Calendar',
    news: 'Market News',
    insider: 'Insider Trading',
    pricing: 'Pricing Plans',
    disclaimer: 'Blublub is a professional shariah financial analysis platform. All investment decisions are solely the responsibility of the user.',
    advancing: 'Advancing',
    declining: 'Declining',
    unchanged: 'Unchanged',
    ticker: 'Ticker',
    name: 'Name',
    price: 'Price',
    change: 'Change',
    marketCap: 'Market Cap',
    volume: 'Volume',
    sector: 'Sector',
    trial: 'Free Trial',
    trialDesc: '1x AI Analysis',
    pro: 'Pro',
    elite: 'Elite',
    month: 'mo',
    buy: 'Buy',
    sell: 'Sell',
    date: 'Date',
    owner: 'Owner',
    shares: 'Shares',
    aiAnalysisDetail: 'Comprehensive report covering technical analysis, fundamentals, and shariah compliance sentiment for 1 selected ticker.',
    tagline: 'Syariah Financial Analysis',
    home: 'Home',
    maps: 'Maps',
    groups: 'Groups',
    portfolio: 'Portfolio',
    account: 'Account',
    settings: 'Settings',
    about: 'About Blublub',
    aiInsights: 'AI Financial Analysis',
    aiAnalysis: 'AI Analysis',
    aiSentiment: 'AI Sentiment',
    aiRecommendation: 'AI Recommendation',
    investments: 'Shariah Investments',
    sukuk: 'Sukuk',
    mutualFunds: 'Shariah Mutual Funds',
    sukukDetails: 'Sukuk Details',
    issuer: 'Issuer',
    type: 'Type',
    shariahStructure: 'Shariah Structure',
    fundAllocation: 'Fund Allocation',
    topHolding: 'Top Holding',
    expenseRatio: 'Expense Ratio',
    aum: 'AUM',
    aiImageAnalysis: 'AI Image Analysis',
    uploadChart: 'Upload chart or document',
    analyze: 'Analyze',
    clear: 'Clear',
    aiPortfolioOptimization: 'AI Portfolio Optimization',
    aiPortfolioRec: 'AI recommends increasing weight in <b>Consumer Staples</b> to hedge against volatility.',
    aiSectorRotation: 'AI detects rotation into <b>Energy</b> as oil prices stabilize globally.',
    sectorRotation: 'Sector Rotation',
    aiUsage: 'AI Usage',
    aiCreditsRemaining: 'You have 50 AI analysis credits remaining for this billing cycle.',
    fullAiReport: 'Full AI Report',
    aiAnalysisFeed: 'AI Analysis Feed',
    unlimitedAiAnalysis: 'Unlimited AI Analysis',
    advancedFilters: 'Advanced Filters',
    customAlerts: 'Custom Alerts',
    adFreeExperience: 'Ad-free Experience',
    subscribePro: 'Subscribe Pro',
    subscribeElite: 'Subscribe Elite',
    forActiveTraders: 'For active traders',
    forInstitutionalTraders: 'For institutional traders',
  }
};

// --- Terms & Conditions Component ---
const TermsConditionsModal = ({ lang = 'id', onClose }: { lang?: Language, onClose: () => void }) => {
  const t = TRANSLATIONS[lang];
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-teal-500">Syarat dan Ketentuan</h2>
            <button
              onClick={onClose}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-4 text-sm text-[var(--text-secondary)]">
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">1. Penggunaan Layanan</h3>
              <p>BLUBLUB menyediakan platform analisis keuangan syariah untuk tujuan informasi dan edukasi. Pengguna bertanggung jawab penuh atas keputusan investasi yang diambil.</p>
            </section>
            
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">2. Akurasi Data</h3>
              <p>Kami berusaha menyediakan data yang akurat, namun tidak menjamin kelengkapan atau ketepatan waktu. Selalu lakukan due diligence sebelum membuat keputusan investasi.</p>
            </section>
            
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">3. Kepatuhan Syariah</h3>
              <p>Analisis syariah disediakan berdasarkan interpretasi terkini dari regulasi dan praktik pasar. Kepatuhan syariah dapat berubah seiring waktu.</p>
            </section>
            
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">4. Privasi dan Keamanan</h3>
              <p>Kami melindungi data pengguna sesuai dengan kebijakan privasi yang berlaku. Data pribadi tidak akan dibagikan kepada pihak ketiga tanpa persetujuan.</p>
            </section>
            
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">5. Batasan Tanggung Jawab</h3>
              <p>BLUBLUB tidak bertanggung jawab atas kerugian yang timbul dari penggunaan informasi di platform ini. Investasi memiliki risiko kehilangan modal.</p>
            </section>
            
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">6. Perubahan Layanan</h3>
              <p>Kami berhak mengubah layanan, harga, atau ketentuan kapan saja dengan pemberitahuan sebelumnya kepada pengguna.</p>
            </section>
            
            <section>
              <h3 className="font-bold text-[var(--text-primary)] mb-2">7. Kontak</h3>
              <p>Untuk pertanyaan atau keluhan, hubungi kami di: blublub.official@zohomail.com</p>
            </section>
          </div>
          
          <div className="mt-6 pt-4 border-t border-[var(--border-color)]">
            <button
              onClick={onClose}
              className="w-full py-2 bg-teal-500 text-black rounded-md font-bold hover:bg-teal-400 transition-all"
            >
              Tutup
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// --- Professional Tour Component ---
const TourComponent = ({ lang = 'id', onClose }: { lang?: Language, onClose: () => void }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightPosition, setHighlightPosition] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const t = TRANSLATIONS[lang];
  
  const tourSteps = [
    {
      title: 'Selamat Datang di BLUBLUB',
      content: 'Platform analisis keuangan syariah profesional. Mari jelajahi fitur-fitur unggulan kami.',
      detail: 'BLUBLUB menyediakan tools analisis saham, emas, sukuk dan reksadana syariah dengan teknologi AI canggih.',
      target: '.logo-section'
    },
    {
      title: 'Jakarta Islamic Index',
      content: 'Index syariah utama Indonesia dengan performa terbaik.',
      detail: 'JII menunjukkan performa saham-saham syariah yang telah melalui proses screening sesuai prinsip syariah. Index ini menjadi acuan utama untuk investasi syariah di Indonesia.',
      target: '.market-overview-section'
    },
    {
      title: 'Analisis AI Canggih',
      content: 'Gunakan teknologi AI terkini untuk mendapatkan insight keuangan yang mendalam.',
      detail: 'AI kami menggunakan machine learning untuk analisis teknikal, fundamental, dan sentimen pasar secara real-time dengan bahasa Gen Z yang profesional.',
      target: '.ai-analysis-section'
    },
        {
      title: 'Emas Trading View',
      content: 'Platform trading emas real-time dengan data lengkap.',
      detail: 'Monitor harga emas Antam secara real-time dengan chart interaktif, timeframe analysis, dan komoditas lainnya. AI analysis untuk prediksi harga emas.',
      target: '.gold-trading-section'
    },
    {
      title: 'Portfolio Rebalance',
      content: 'Optimasi portfolio otomatis dengan AI recommendations.',
      detail: 'AI menganalisis portfolio Anda dan memberikan rekomendasi rebalance untuk optimalisasi risk-return. Eksekusi rebalance dengan satu klik.',
      target: '.portfolio-rebalance-section'
    },
    {
      title: 'Heatmap Pasar Real-time',
      content: 'Pantau pergerakan saham secara real-time dengan visualisasi heatmap.',
      detail: 'Heatmap menunjukkan performa semua saham syariah dalam satu tampilan. Hijau untuk naik, merah untuk turun dengan AI sector analysis.',
      target: '.heatmap-section'
    },
    {
      title: 'Screener Saham Profesional',
      content: 'Filter saham syariah sesuai kriteria investasi Anda.',
      detail: 'Filter berdasarkan sektor, PE ratio, market cap, dan kepatuhan syariah untuk menemukan saham terbaik dengan AI recommendations.',
      target: '.screener-section'
    },
    {
      title: 'Multi-Language Support',
      content: 'Beralih antara Bahasa Indonesia dan English.',
      detail: 'Dukungan penuh untuk Bahasa Indonesia dan English dengan terminologi keuangan yang akurat dan AI responses dalam Gen Z style.',
      target: '.language-toggle'
    },
    {
      title: 'Pricing Plans',
      content: 'Pilih paket langganan yang sesuai dengan kebutuhan analisis Anda.',
      detail: 'Free trial untuk testing, Pro untuk trader aktif, Elite untuk institusi dengan AI analysis unlimited dan priority support.',
      target: '.pricing-section'
    }
  ];

  useEffect(() => {
    const currentTarget = tourSteps[currentStep]?.target;
    if (currentTarget) {
      const element = document.querySelector(currentTarget);
      if (element) {
        const rect = element.getBoundingClientRect();
        setHighlightPosition({
          top: rect.top + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
          height: rect.height
        });
        
        // Scroll element into view
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      setHighlightPosition(null);
    }
  }, [currentStep]);

  const nextStep = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <>
      {/* Highlight Overlay */}
      {highlightPosition && (
        <div 
          className="fixed z-40 pointer-events-none"
          style={{
            top: highlightPosition.top - 4,
            left: highlightPosition.left - 4,
            width: highlightPosition.width + 8,
            height: highlightPosition.height + 8,
          }}
        >
          <div className="absolute inset-0 border-2 border-teal-500 rounded-lg shadow-lg shadow-teal-500/50 animate-pulse" />
          <div className="absolute inset-0 bg-teal-500/10 rounded-lg" />
        </div>
      )}
      
      {/* Tour Modal */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-teal-500">
                {tourSteps[currentStep].title}
              </h3>
              <button
                onClick={onClose}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <p className="text-[var(--text-secondary)]">
                {tourSteps[currentStep].content}
              </p>
              
              <div className="p-3 bg-teal-500/5 border border-teal-500/20 rounded-lg">
                <p className="text-sm text-[var(--text-secondary)]">
                  {tourSteps[currentStep].detail}
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {tourSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentStep ? 'bg-teal-500' : 'bg-[var(--border-color)]'
                    }`}
                  />
                ))}
              </div>
              
              <div className="flex gap-2">
                {currentStep > 0 && (
                  <button
                    onClick={prevStep}
                    className="px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded-md text-sm hover:bg-[var(--bg-tertiary) transition-colors"
                  >
                    Kembali
                  </button>
                )}
                <button
                  onClick={nextStep}
                  className="px-4 py-1 bg-teal-500 text-black rounded-md text-sm font-bold hover:bg-teal-400 transition-colors"
                >
                  {currentStep === tourSteps.length - 1 ? 'Selesai' : 'Lanjut'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};

// --- Gold Trading View Component ---
const GoldTradingView = ({ lang = 'id' }: { lang?: Language }) => {
  const t = TRANSLATIONS[lang];
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const [chartType, setChartType] = useState('candlestick');
  
  return (
    <div className="finviz-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[11px] font-black uppercase text-teal-500 flex items-center gap-2">
          <TrendingUp size={14} />
          Emas Trading View
        </h3>
        <div className="flex gap-2">
          {['1D', '1W', '1M', '3M', '1Y'].map((timeframe) => (
            <button
              key={timeframe}
              onClick={() => setSelectedTimeframe(timeframe)}
              className={`px-2 py-1 text-[10px] rounded ${
                selectedTimeframe === timeframe
                  ? 'bg-teal-500 text-black font-bold'
                  : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
              }`}
            >
              {timeframe}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-[var(--bg-tertiary)] p-2 rounded">
          <p className="text-[9px] text-[var(--text-muted)]">Harga Saat Ini</p>
          <p className="text-sm font-bold text-teal-500">Rp {GOLD_DATA.currentPrice.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-[var(--bg-tertiary)] p-2 rounded">
          <p className="text-[9px] text-[var(--text-muted)]">Perubahan</p>
          <p className={`text-sm font-bold ${GOLD_DATA.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {GOLD_DATA.changePercent >= 0 ? '+' : ''}{GOLD_DATA.changePercent}%
          </p>
        </div>
        <div className="bg-[var(--bg-tertiary)] p-2 rounded">
          <p className="text-[9px] text-[var(--text-muted)]">Tertinggi 24J</p>
          <p className="text-sm font-bold">Rp {GOLD_DATA.high24h.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-[var(--bg-tertiary)] p-2 rounded">
          <p className="text-[9px] text-[var(--text-muted)]">Terendah 24J</p>
          <p className="text-sm font-bold">Rp {GOLD_DATA.low24h.toLocaleString('id-ID')}</p>
        </div>
      </div>
      
      <div className="bg-[var(--bg-tertiary)] h-64 rounded-lg flex items-center justify-center mb-4">
        <div className="text-center">
          <TrendingUp size={48} className="text-teal-500 mx-auto mb-2" />
          <p className="text-[var(--text-secondary)] text-sm">Interactive Chart</p>
          <p className="text-[var(--text-muted)] text-[10px]">Real-time gold price movements</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AIInsightPanel ticker="XAU" type="stock" complex={true} lang={lang} />
        <div className="space-y-3">
          <h4 className="text-[10px] font-black uppercase text-teal-500">Komoditas Lainnya</h4>
          {COMMODITIES_DATA.slice(1).map((commodity, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded">
              <div>
                <p className="text-[10px] font-bold">{commodity.name}</p>
                <p className="text-[9px] text-[var(--text-muted)]">{commodity.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold">Rp {commodity.price.toLocaleString('id-ID')}</p>
                <p className={`text-[9px] ${commodity.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {commodity.change >= 0 ? '+' : ''}{commodity.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Investment Calculator Component ---
const InvestmentCalculator = ({ lang = 'id' }: { lang?: Language }) => {
  const t = TRANSLATIONS[lang];
  const [initialAmount, setInitialAmount] = useState('10000000');
  const [monthlyContribution, setMonthlyContribution] = useState('1000000');
  const [years, setYears] = useState('5');
  const [expectedReturn, setExpectedReturn] = useState('12');
  const [result, setResult] = useState<{ total: number; contributions: number; earnings: number } | null>(null);
  
  const calculate = () => {
    const P = parseFloat(initialAmount);
    const PMT = parseFloat(monthlyContribution);
    const r = parseFloat(expectedReturn) / 100 / 12;
    const n = parseFloat(years) * 12;
    
    const futureValue = P * Math.pow(1 + r, n) + PMT * ((Math.pow(1 + r, n) - 1) / r);
    const totalContributions = P + (PMT * n);
    const earnings = futureValue - totalContributions;
    
    setResult({
      total: futureValue,
      contributions: totalContributions,
      earnings: earnings
    });
  };
  
  return (
    <div className="finviz-card p-4">
      <h3 className="text-[11px] font-black uppercase mb-4 flex items-center gap-2">
        <Calculator size={14} className="text-teal-500" />
        Kalkulator Investasi Syariah
      </h3>
      
      <div className="space-y-3">
        <div>
          <label className="text-[9px] text-[var(--text-muted)]">Investasi Awal (Rp)</label>
          <input
            type="number"
            value={initialAmount}
            onChange={(e) => setInitialAmount(e.target.value)}
            className="w-full mt-1 px-2 py-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded text-[10px]"
          />
        </div>
        
        <div>
          <label className="text-[9px] text-[var(--text-muted)]">Kontribusi Bulanan (Rp)</label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(e.target.value)}
            className="w-full mt-1 px-2 py-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded text-[10px]"
          />
        </div>
        
        <div>
          <label className="text-[9px] text-[var(--text-muted)]">Jangka Waktu (Tahun)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="w-full mt-1 px-2 py-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded text-[10px]"
          />
        </div>
        
        <div>
          <label className="text-[9px] text-[var(--text-muted)]">Ekspektasi Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="w-full mt-1 px-2 py-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded text-[10px]"
          />
        </div>
        
        <button
          onClick={calculate}
          className="w-full py-2 bg-teal-500 text-black rounded font-bold text-sm hover:bg-teal-400 transition-colors"
        >
          Hitung Potensi Investasi
        </button>
        
        {result && (
          <div className="mt-4 p-3 bg-teal-500/5 border border-teal-500/20 rounded-lg space-y-2">
            <div className="flex justify-between">
              <span className="text-[10px] text-[var(--text-muted)]">Total Nilai:</span>
              <span className="text-[10px] font-bold text-teal-500">
                Rp {result.total.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[10px] text-[var(--text-muted)]">Total Kontribusi:</span>
              <span className="text-[10px] font-bold">
                Rp {result.contributions.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[10px] text-[var(--text-muted)]">Potensi Keuntungan:</span>
              <span className="text-[10px] font-bold text-green-500">
                Rp {result.earnings.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-4">
        <AIInsightPanel ticker="PORTFOLIO" type="fund" complex={true} lang={lang} />
      </div>
    </div>
  );
};

// --- Portfolio Rebalance Component ---
const PortfolioRebalance = ({ lang = 'id' }: { lang?: Language }) => {
  const [rebalanceData, setRebalanceData] = useState<any[]>([]);
  const [isRebalancing, setIsRebalancing] = useState(false);
  
  const calculateRebalance = () => {
    setIsRebalancing(true);
    // Simulasi data rebalance
    const mockRebalance = [
      { ticker: 'BRIS', currentWeight: 20, targetWeight: 25, action: 'BUY', shares: 2500, amount: 6125000 },
      { ticker: 'TLKM', currentWeight: 20, targetWeight: 15, action: 'SELL', shares: 3333, amount: 12733340 },
      { ticker: 'ADRO', currentWeight: 20, targetWeight: 20, action: 'HOLD', shares: 0, amount: 0 },
      { ticker: 'INCO', currentWeight: 20, targetWeight: 15, action: 'SELL', shares: 2427, amount: 10002840 },
      { ticker: 'UNVR', currentWeight: 20, targetWeight: 25, action: 'BUY', shares: 1866, amount: 5000880 }
    ];
    
    setTimeout(() => {
      setRebalanceData(mockRebalance);
      setIsRebalancing(false);
    }, 2000);
  };
  
  const executeRebalance = () => {
    alert('Portfolio rebalance executed successfully!');
    setRebalanceData([]);
  };
  
  return (
    <div className="finviz-card p-4">
      <h3 className="text-[11px] font-black uppercase mb-4 flex items-center gap-2">
        <RefreshCw size={14} className="text-teal-500" />
        Portfolio Rebalance
      </h3>
      
      <div className="space-y-4">
        <div className="p-3 bg-teal-500/5 border border-teal-500/20 rounded-lg">
          <p className="text-sm text-[var(--text-secondary)]">
            AI merekomendasikan peningkatan bobot di sektor Consumer Staples untuk lindung nilai terhadap volatilitas.
          </p>
        </div>
        
        <button
          onClick={calculateRebalance}
          disabled={isRebalancing}
          className="w-full py-2 bg-teal-500 text-black rounded font-bold text-sm hover:bg-teal-400 transition-colors disabled:opacity-50"
        >
          {isRebalancing ? 'Menghitung...' : 'Hitung Rebalance'}
        </button>
        
        {rebalanceData.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-[10px] font-black uppercase text-teal-500">Rekomendasi Rebalance</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-[10px]">
                <thead>
                  <tr className="border-b border-[var(--border-color)]">
                    <th className="text-left p-2">Ticker</th>
                    <th className="text-center p-2">Bobot Saat Ini</th>
                    <th className="text-center p-2">Target Bobot</th>
                    <th className="text-center p-2">Aksi</th>
                    <th className="text-right p-2">Lembar Saham</th>
                    <th className="text-right p-2">Nilai (Rp)</th>
                  </tr>
                </thead>
                <tbody>
                  {rebalanceData.map((item, index) => (
                    <tr key={index} className="border-b border-[var(--border-color)]">
                      <td className="p-2 font-bold">{item.ticker}</td>
                      <td className="text-center p-2">{item.currentWeight}%</td>
                      <td className="text-center p-2">{item.targetWeight}%</td>
                      <td className="text-center p-2">
                        <span className={`px-2 py-1 rounded text-[8px] font-bold ${
                          item.action === 'BUY' ? 'bg-green-500/20 text-green-500' :
                          item.action === 'SELL' ? 'bg-red-500/20 text-red-500' :
                          'bg-gray-500/20 text-gray-500'
                        }`}>
                          {item.action}
                        </span>
                      </td>
                      <td className="text-right p-2">{item.shares.toLocaleString('id-ID')}</td>
                      <td className="text-right p-2">{item.amount.toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2 bg-[var(--bg-tertiary)] rounded">
                <p className="text-[9px] text-[var(--text-muted)]">Total Buy</p>
                <p className="text-sm font-bold text-green-500">
                  Rp {rebalanceData.filter(d => d.action === 'BUY').reduce((sum, d) => sum + d.amount, 0).toLocaleString('id-ID')}
                </p>
              </div>
              <div className="p-2 bg-[var(--bg-tertiary)] rounded">
                <p className="text-[9px] text-[var(--text-muted)]">Total Sell</p>
                <p className="text-sm font-bold text-red-500">
                  Rp {rebalanceData.filter(d => d.action === 'SELL').reduce((sum, d) => sum + d.amount, 0).toLocaleString('id-ID')}
                </p>
              </div>
            </div>
            
            <button
              onClick={executeRebalance}
              className="w-full py-2 bg-black text-white rounded font-bold text-sm hover:bg-gray-800 transition-colors"
            >
              Eksekusi Rebalance Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Components ---

const InvestmentChart = ({ data, title }: { data: any[], title: string }) => {
  return (
    <div className="finviz-card p-4 h-[400px]">
      <h3 className="text-[11px] font-black uppercase mb-3 border-b border-[var(--border-color)] pb-1">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
          <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#151515', border: '1px solid #333', fontSize: '10px' }}
            itemStyle={{ color: '#14b8a6' }}
          />
          <Area type="monotone" dataKey="value" stroke="#14b8a6" fillOpacity={1} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const TradingViewChart = ({ symbol }: { symbol: string }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    container.innerHTML = '';
    
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": `IDX:${symbol}`,
      "interval": "D",
      "timezone": "Asia/Jakarta",
      "theme": "dark",
      "style": "1",
      "locale": "en",
      "enable_publishing": false,
      "allow_symbol_change": true,
      "calendar": false,
      "support_host": "https://www.tradingview.com"
    });
    
    container.appendChild(script);
  }, [symbol]);

  return <div ref={containerRef} className="w-full h-[500px]" />;
};

const IndexWidget = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "colorTheme": "dark",
      "dateRange": "12M",
      "showChart": true,
      "locale": "en",
      "width": "100%",
      "height": "400",
      "largeChartUrl": "",
      "isTransparent": true,
      "showSymbolLogo": true,
      "showFloatingTooltip": false,
      "tabs": [
        {
          "title": "Indices",
          "symbols": [
            { "s": "IDX:JII", "d": "JII" },
            { "s": "IDX:COMPOSITE", "d": "IHSG" },
            { "s": "IDX:LQ45", "d": "LQ45" },
            { "s": "IDX:IDX30", "d": "IDX30" }
          ],
          "originalTitle": "Indices"
        }
      ]
    });
    
    container.appendChild(script);
  }, []);

  return <div ref={containerRef} className="w-full" />;
};

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [isDark, setIsDark] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [user, setUser] = useState<User | null>(null);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [selectedStock, setSelectedStock] = useState<string>('BRIS');
  const [selectedInvestment, setSelectedInvestment] = useState<{ name: string, type: 'sukuk' | 'fund' }>({ name: SUKUK_DATA[0].name, type: 'sukuk' });
  const [sortConfig, setSortConfig] = useState<{ key: keyof Stock; direction: 'asc' | 'desc' } | null>(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [showTour, setShowTour] = useState(true);
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [showTerms, setShowTerms] = useState(false);
  const [filters, setFilters] = useState({
    shariah: 'all',
    peRange: 'all',
    marketCapRange: 'all',
    sector: 'all'
  });

  useEffect(() => {
    const root = document.documentElement;
    switch(fontSize) {
      case 'small':
        root.style.fontSize = '14px';
        break;
      case 'medium':
        root.style.fontSize = '16px';
        break;
      case 'large':
        root.style.fontSize = '18px';
        break;
    }
  }, [fontSize]);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
      if (user) {
        // Sync user profile
        setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          createdAt: serverTimestamp()
        }, { merge: true }).catch(e => handleFirestoreError(e, OperationType.WRITE, `users/${user.uid}`));

        // Listen to watchlist
        const q = query(collection(db, 'watchlist'), where('uid', '==', user.uid));
        onSnapshot(q, (snapshot) => {
          setWatchlist(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }, (e) => handleFirestoreError(e, OperationType.LIST, 'watchlist'));
      } else {
        setWatchlist([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error(error);
    }
  };

  const toggleWatchlist = async (ticker: string, type: 'stock' | 'sukuk' | 'fund') => {
    if (!user) return handleLogin();
    const existing = watchlist.find(item => item.ticker === ticker && item.type === type);
    if (existing) {
      await deleteDoc(doc(db, 'watchlist', existing.id)).catch(e => handleFirestoreError(e, OperationType.DELETE, `watchlist/${existing.id}`));
    } else {
      await addDoc(collection(db, 'watchlist'), {
        uid: user.uid,
        ticker,
        type,
        addedAt: serverTimestamp()
      }).catch(e => handleFirestoreError(e, OperationType.CREATE, 'watchlist'));
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const t = TRANSLATIONS[lang];
  const userEmail = 'fikri08619@gmail.com';

  const [activeSection, setActiveSection] = useState('home');

  const sortedStocks = useMemo(() => {
    let filteredItems = [...STOCKS_DATA];

    // Apply filters
    if (filters.shariah !== 'all') {
      filteredItems = filteredItems.filter(s => s.shariah === (filters.shariah === 'shariah'));
    }
    if (filters.sector !== 'all') {
      filteredItems = filteredItems.filter(s => s.sector === filters.sector);
    }
    if (filters.peRange !== 'all') {
      filteredItems = filteredItems.filter(s => {
        if (filters.peRange === 'low') return s.pe > 0 && s.pe < 15;
        if (filters.peRange === 'medium') return s.pe >= 15 && s.pe < 30;
        if (filters.peRange === 'high') return s.pe >= 30;
        if (filters.peRange === 'negative') return s.pe < 0;
        return true;
      });
    }
    if (filters.marketCapRange !== 'all') {
      filteredItems = filteredItems.filter(s => {
        const cap = parseFloat(s.marketCap);
        if (filters.marketCapRange === 'small') return cap < 50;
        if (filters.marketCapRange === 'medium') return cap >= 50 && cap < 200;
        if (filters.marketCapRange === 'large') return cap >= 200;
        return true;
      });
    }

    if (sortConfig !== null) {
      filteredItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return filteredItems;
  }, [sortConfig, filters]);

  const requestSort = (key: keyof Stock) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const stats = useMemo(() => {
    const advancing = STOCKS_DATA.filter(s => s.change > 0).length;
    const declining = STOCKS_DATA.filter(s => s.change < 0).length;
    const unchanged = STOCKS_DATA.filter(s => s.change === 0).length;
    return { advancing, declining, unchanged };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans selection:bg-teal-500/30">
      {/* --- Finviz-style Header --- */}
      <header className="bg-[var(--nav-bg)] border-b border-[var(--border-color)] sticky top-0 z-50 shadow-sm">
        {/* Top Bar: Logo & Search */}
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 logo-section">
            <img 
              src="/polar-bear-bubble.png" 
              alt="BLUBLUB Logo" 
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-[var(--text-primary)] leading-none uppercase">
                BLUBLUB
              </h1>
              <p className="text-[10px] font-bold text-[#14b8a6] uppercase tracking-widest mt-0.5">
                {t.tagline}
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-xl w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
            <input 
              type="text" 
              placeholder="Search ticker, company or profile" 
              className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-md py-2 pl-10 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[var(--bg-secondary)] rounded-md p-2 border border-[var(--border-color)] theme-toggle">
              <button 
                onClick={() => setIsDark(false)}
                className={`p-2 rounded ${!isDark ? 'bg-white shadow-sm text-teal-500' : 'text-[var(--text-secondary)]'}`}
              >
                <Sun size={16} />
              </button>
              <button 
                onClick={() => setIsDark(true)}
                className={`p-2 rounded ${isDark ? 'bg-[#252525] shadow-sm text-teal-500' : 'text-[var(--text-secondary)]'}`}
              >
                <Moon size={16} />
              </button>
            </div>
            
            <div className="h-6 w-px bg-[var(--border-color)] mx-1" />
            
            {user ? (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setActiveSection('account')}
                  className="flex items-center gap-2 p-1 hover:bg-[var(--bg-secondary)] rounded-md transition-colors"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-6 h-6 rounded-full border border-teal-500/50" />
                  ) : (
                    <UserIcon size={18} className="text-[var(--text-secondary)]" />
                  )}
                  <span className="text-xs font-medium hidden sm:inline text-[var(--text-secondary)]">{user.displayName?.split(' ')[0]}</span>
                </button>
                <button 
                  onClick={handleLogout}
                  className="p-2 rounded-md hover:bg-red-500/10 text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-2 px-3 py-1.5 bg-teal-500 text-black rounded-md text-xs font-black uppercase hover:bg-teal-400 transition-all"
              >
                <LogIn size={14} />
                Login
              </button>
            )}
            
            <div className="flex items-center bg-[var(--bg-secondary)] rounded-md p-2 border border-[var(--border-color)] language-toggle">
              <button 
                onClick={() => setLang('id')}
                className={`px-3 py-1.5 rounded font-bold transition-all ${
                  lang === 'id' 
                    ? 'bg-teal-500 text-black shadow-sm' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                ID
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded font-bold transition-all ${
                  lang === 'en' 
                    ? 'bg-teal-500 text-black shadow-sm' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
            </div>
            
            <div className="flex items-center bg-[var(--bg-secondary)] rounded-md p-2 border border-[var(--border-color)] font-size-toggle">
              <button 
                onClick={() => setFontSize('small')}
                className={`px-2 py-1 rounded font-bold transition-all ${
                  fontSize === 'small' 
                    ? 'bg-teal-500 text-black shadow-sm' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="text-xs font-black">A</span>
              </button>
              <button 
                onClick={() => setFontSize('medium')}
                className={`px-2 py-1 rounded font-bold transition-all ${
                  fontSize === 'medium' 
                    ? 'bg-teal-500 text-black shadow-sm' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="text-sm font-bold">A</span>
              </button>
              <button 
                onClick={() => setFontSize('large')}
                className={`px-2 py-1 rounded font-bold transition-all ${
                  fontSize === 'large' 
                    ? 'bg-teal-500 text-black shadow-sm' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="text-lg font-black">A</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)]">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between">
            <nav className="flex flex-wrap items-center overflow-x-auto no-scrollbar">
              {[
                { id: 'home', label: t.home },
                { id: 'news', label: t.news },
                { id: 'screener', label: t.screener },
                { id: 'investments', label: t.investments },
                { id: 'charts', label: t.charts },
                { id: 'maps', label: t.maps },
                { id: 'groups', label: t.groups },
                { id: 'portfolio', label: t.portfolio },
                { id: 'insider', label: t.insider },
                { id: 'calendar', label: t.calendar },
                { id: 'pricing', label: t.pricing },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`px-4 py-2 text-[12px] font-bold uppercase tracking-tight transition-colors border-b-2 ${
                    activeSection === item.id 
                      ? 'text-teal-500 border-teal-500 bg-teal-500/5' 
                      : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Ticker Bar */}
      <TickerBar isDark={isDark} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* --- Top Bar Stats --- */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-[var(--bg-secondary)] p-4 rounded-lg border border-[var(--border-color)] flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest font-bold mb-1">{t.advancing}</p>
                    <p className="text-xl font-mono text-green-500">{stats.advancing}</p>
                  </div>
                  <TrendingUp className="text-green-500/20" size={24} />
                </div>
                <div className="bg-[var(--bg-secondary)] p-4 rounded-lg border border-[var(--border-color)] flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest font-bold mb-1">{t.declining}</p>
                    <p className="text-xl font-mono text-red-500">{stats.declining}</p>
                  </div>
                  <TrendingDown className="text-red-500/20" size={24} />
                </div>
                <div className="bg-[var(--bg-secondary)] p-4 rounded-lg border border-[var(--border-color)] flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest font-bold mb-1">JAKISLAM</p>
                    <p className="text-xl font-mono text-teal-500">624.52</p>
                  </div>
                  <BarChart3 className="text-teal-500/20" size={24} />
                </div>
                <div className="bg-[var(--bg-secondary)] p-4 rounded-lg border border-[var(--border-color)] flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest font-bold mb-1">IDX30</p>
                    <p className="text-xl font-mono text-[var(--text-primary)]">482.10</p>
                  </div>
                  <PieChart className="text-[var(--text-primary)]/20" size={24} />
                </div>
              </div>

              {/* --- Image Carousel Section --- */}
              <section className="carousel-section">
                <ImageCarousel />
              </section>

              {/* --- Heatmap Section --- */}
              <section className="space-y-3 heatmap-section">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-5 bg-teal-500 rounded-full" />
                  <h2 className="text-sm font-bold uppercase tracking-tight">{t.heatmap}</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-1.5">
                  {STOCKS_DATA.map((stock) => (
                    <motion.div 
                      key={stock.ticker}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => {
                        setSelectedStock(stock.ticker);
                        setActiveSection('charts');
                      }}
                      className={`
                        cursor-pointer p-3 rounded border flex flex-col justify-between h-20 transition-all
                        ${stock.changePercent > 0 ? 'bg-green-500/10 hover:bg-green-500/20 border-green-500/30' : 
                          stock.changePercent < 0 ? 'bg-red-500/10 hover:bg-red-500/20 border-red-500/30' : 
                          'bg-gray-500/10 hover:bg-gray-500/20 border-[var(--border-color)]'}
                      `}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-sm">{stock.ticker}</span>
                        <span className={`text-[10px] font-mono font-bold ${stock.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {stock.changePercent > 0 ? '+' : ''}{stock.changePercent}%
                        </span>
                      </div>
                      <div className="text-[10px] text-[var(--text-secondary)] truncate">{stock.name}</div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* --- Main Content Grid --- */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-3 space-y-4">
                  <section className="finviz-card p-4">
                    <h3 className="text-[11px] font-black uppercase mb-3 flex items-center gap-2 border-b border-[var(--border-color)] pb-1">
                      <Activity size={14} className="text-teal-500" />
                      Market Overview
                    </h3>
                    <IndexWidget />
                    <div className="mt-4">
                      <AIInsightPanel ticker="JII" lang={lang} complex={true} />
                    </div>
                  </section>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <section className="finviz-card p-4 ai-analysis-section">
                      <h3 className="text-[11px] font-black uppercase mb-3 flex items-center gap-2 border-b border-[var(--border-color)] pb-1">
                        <Activity size={14} className="text-teal-500" />
                        {t.aiInsights}
                      </h3>
                      <div className="space-y-4">
                        <AIInsightPanel ticker="BRIS" lang={lang} complex={true} />
                        <AIInsightPanel ticker="TLKM" lang={lang} complex={true} />
                      </div>
                    </section>
                    
                    <section className="finviz-card p-4">
                      <h3 className="text-[11px] font-black uppercase mb-3 flex items-center gap-2 border-b border-[var(--border-color)] pb-1">
                        <Newspaper size={14} className="text-teal-500" />
                        Top Stories
                      </h3>
                    <div className="space-y-3">
                      {[
                        { time: '10m ago', title: 'BRIS Laba Bersih Tumbuh 33% di Q1 2024', source: 'CNBC ID' },
                        { time: '1h ago', title: 'IHSG Menguat Terimbas Kenaikan Harga Komoditas', source: 'Bloomberg' },
                        { time: '3h ago', title: 'TLKM Fokus Ekspansi Data Center Global', source: 'Kontan' },
                        { time: '5h ago', title: 'ADRO Umumkan Dividen Interim Jumbo', source: 'Investor Daily' },
                      ].map((news, i) => (
                        <div key={i} className="space-y-1 group cursor-pointer">
                          <p className="text-[9px] text-[var(--text-muted)] flex items-center gap-2">
                            {news.source} · {news.time}
                          </p>
                          <h4 className="text-[11px] font-bold text-[var(--text-primary)] group-hover:text-teal-500 transition-colors leading-snug">
                            {news.title}
                          </h4>
                        </div>
                      ))}
                    </div>
                  </section>
                    <section className="finviz-card p-4">
                      <h3 className="text-[11px] font-black uppercase mb-3 flex items-center gap-2 border-b border-[var(--border-color)] pb-1">
                        <Calendar size={14} className="text-teal-500" />
                        Economic Events
                      </h3>
                      <div className="space-y-2">
                        {[
                          { date: 'Apr 01', event: 'Inflation Rate YoY', actual: '2.75%', forecast: '2.60%' },
                          { date: 'Apr 05', event: 'Foreign Exchange Reserves', actual: '-', forecast: '$145B' },
                          { date: 'Apr 15', event: 'Trade Balance', actual: '-', forecast: '$3.2B' },
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-[10px] py-1 border-b border-[var(--border-color)] last:border-0">
                            <span className="font-bold text-teal-500">{item.date}</span>
                            <span className="flex-1 px-2 truncate">{item.event}</span>
                            <span className="font-mono text-[var(--text-muted)]">{item.forecast}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'screener' && (
            <motion.div 
              key="screener"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4 screener-section"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2 bg-[var(--bg-secondary)] p-2 rounded">
                 <div className="flex gap-4">
                    <select 
                      value={filters.shariah}
                      onChange={(e) => setFilters(prev => ({ ...prev, shariah: e.target.value }))}
                      className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[10px] px-2 py-1 rounded font-bold"
                    >
                       <option value="all">All Stocks</option>
                       <option value="shariah">Shariah Only</option>
                       <option value="non-shariah">Non-Shariah</option>
                    </select>
                    <select 
                      value={filters.sector}
                      onChange={(e) => setFilters(prev => ({ ...prev, sector: e.target.value }))}
                      className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[10px] px-2 py-1 rounded font-bold"
                    >
                       <option value="all">All Sectors</option>
                       {Array.from(new Set(STOCKS_DATA.map(s => s.sector))).map(sector => (
                         <option key={sector} value={sector}>{sector}</option>
                       ))}
                    </select>
                 </div>
                 <div className="flex gap-2">
                    <button 
                      onClick={() => setIsFilterModalOpen(true)}
                      className="px-2 py-1 bg-teal-500 text-black text-[10px] font-bold rounded flex items-center gap-1"
                    >
                      <SettingsIcon size={12} />
                      Filters
                    </button>
                    <button 
                      onClick={() => setFilters({ shariah: 'all', peRange: 'all', marketCapRange: 'all', sector: 'all' })}
                      className="px-2 py-1 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-[10px] font-bold rounded border border-[var(--border-color)]"
                    >
                      Reset
                    </button>
                 </div>
              </div>

              {/* Filter Modal */}
              <AnimatePresence>
                {isFilterModalOpen && (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
                    >
                      <div className="p-4 border-b border-[var(--border-color)] flex justify-between items-center">
                        <h3 className="text-sm font-black uppercase tracking-tight">Advanced Filters</h3>
                        <button onClick={() => setIsFilterModalOpen(false)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                          <Activity size={18} />
                        </button>
                      </div>
                      <div className="p-6 space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-teal-500">Shariah Compliance</label>
                          <select 
                            value={filters.shariah}
                            onChange={(e) => setFilters(prev => ({ ...prev, shariah: e.target.value }))}
                            className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs p-2 rounded"
                          >
                            <option value="all">Any</option>
                            <option value="shariah">Shariah Compliant</option>
                            <option value="non-shariah">Non-Shariah</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-teal-500">P/E Ratio Range</label>
                          <select 
                            value={filters.peRange}
                            onChange={(e) => setFilters(prev => ({ ...prev, peRange: e.target.value }))}
                            className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs p-2 rounded"
                          >
                            <option value="all">Any</option>
                            <option value="low">Low (0 - 15)</option>
                            <option value="medium">Medium (15 - 30)</option>
                            <option value="high">High (30+)</option>
                            <option value="negative">Negative</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-teal-500">Market Cap Range</label>
                          <select 
                            value={filters.marketCapRange}
                            onChange={(e) => setFilters(prev => ({ ...prev, marketCapRange: e.target.value }))}
                            className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs p-2 rounded"
                          >
                            <option value="all">Any</option>
                            <option value="small">Small Cap (&lt; 50T)</option>
                            <option value="medium">Mid Cap (50T - 200T)</option>
                            <option value="large">Large Cap (200T+)</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-teal-500">Sector</label>
                          <select 
                            value={filters.sector}
                            onChange={(e) => setFilters(prev => ({ ...prev, sector: e.target.value }))}
                            className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs p-2 rounded"
                          >
                            <option value="all">All Sectors</option>
                            {Array.from(new Set(STOCKS_DATA.map(s => s.sector))).map(sector => (
                              <option key={sector} value={sector}>{sector}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="p-4 bg-[var(--bg-tertiary)] border-t border-[var(--border-color)] flex gap-3">
                        <button 
                          onClick={() => setIsFilterModalOpen(false)}
                          className="flex-1 py-2 bg-teal-500 text-black text-xs font-bold rounded uppercase"
                        >
                          Apply Filters
                        </button>
                        <button 
                          onClick={() => {
                            setFilters({ shariah: 'all', peRange: 'all', marketCapRange: 'all', sector: 'all' });
                            setIsFilterModalOpen(false);
                          }}
                          className="flex-1 py-2 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-bold rounded uppercase"
                        >
                          Clear All
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
                <div className="xl:col-span-3 overflow-x-auto finviz-card">
                  <table className="w-full finviz-table">
                    <thead>
                      <tr>
                        <th onClick={() => requestSort('ticker')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Ticker</th>
                        <th onClick={() => requestSort('name')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Company</th>
                        <th onClick={() => requestSort('sector')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Sector</th>
                        <th onClick={() => requestSort('marketCap')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Market Cap</th>
                        <th onClick={() => requestSort('pe')} className="cursor-pointer hover:bg-[var(--bg-primary)]">P/E</th>
                        <th onClick={() => requestSort('price')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Price</th>
                        <th onClick={() => requestSort('changePercent')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Change</th>
                        <th onClick={() => requestSort('volume')} className="cursor-pointer hover:bg-[var(--bg-primary)]">Volume</th>
                        <th>AI Sentiment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedStocks.map((stock) => (
                        <tr 
                          key={stock.ticker} 
                          className={`hover:bg-teal-500/5 cursor-pointer ${selectedStock === stock.ticker ? 'bg-teal-500/10' : ''}`}
                          onClick={() => setSelectedStock(stock.ticker)}
                        >
                          <td className="font-bold text-teal-500">{stock.ticker}</td>
                          <td className="font-medium">{stock.name}</td>
                          <td className="text-[var(--text-muted)]">{stock.sector}</td>
                          <td>{stock.marketCap}</td>
                          <td className={stock.pe < 0 ? 'text-red-500' : ''}>{stock.pe}</td>
                          <td className="font-mono">{stock.price.toLocaleString()}</td>
                          <td className={`font-bold ${stock.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {stock.changePercent > 0 ? '+' : ''}{stock.changePercent}%
                          </td>
                          <td className="text-[var(--text-muted)]">{stock.volume}</td>
                          <td>
                             <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase ${stock.changePercent > 0 ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                                {stock.changePercent > 1 ? 'Bullish' : stock.changePercent < -1 ? 'Bearish' : 'Neutral'}
                             </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="space-y-4">
                   <AIInsightPanel ticker={selectedStock} lang={lang} />
                   <div className="finviz-card p-4 space-y-3">
                      <h4 className="text-[10px] font-black uppercase text-teal-500 border-b border-[var(--border-color)] pb-1">Quick Analysis: {selectedStock}</h4>
                      <div className="space-y-2">
                         <div className="flex justify-between text-[10px]">
                            <span className="text-[var(--text-muted)]">Shariah Compliance</span>
                            <span className="text-green-500 font-bold">PASSED</span>
                         </div>
                         <div className="flex justify-between text-[10px]">
                            <span className="text-[var(--text-muted)]">RSI (14)</span>
                            <span className="font-bold">54.2 (Neutral)</span>
                         </div>
                         <div className="flex justify-between text-[10px]">
                            <span className="text-[var(--text-muted)]">MACD</span>
                            <span className="text-green-500 font-bold">Bullish Crossover</span>
                         </div>
                      </div>
                       <button className="w-full py-2 bg-teal-500 text-black text-[10px] font-black rounded uppercase hover:bg-teal-400 transition-all">{t.fullAiReport}</button>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'investments' && (
            <motion.div 
              key="investments"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 investments-section"
            >
              <ShariaInvestments lang={lang} />
            </motion.div>
          )}

          {activeSection === 'charts' && (
            <motion.div 
              key="charts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-4 gap-4"
            >
              <div className="lg:col-span-3 finviz-card h-[600px]">
                <TradingViewChart symbol={selectedStock} />
              </div>
              <div className="space-y-4">
                 <div className="finviz-card p-4 space-y-4">
                    <h3 className="text-[11px] font-black uppercase border-b border-[var(--border-color)] pb-1">Chart Controls</h3>
                    <AIInsightPanel ticker={selectedStock} type="stock" complex={true} lang={lang} />
                    <div className="grid grid-cols-2 gap-2">
                       {STOCKS_DATA.slice(0, 10).map(s => (
                          <button 
                            key={s.ticker}
                            onClick={() => setSelectedStock(s.ticker)}
                            className={`px-2 py-1 text-[10px] font-bold rounded border transition-all ${selectedStock === s.ticker ? 'bg-teal-500 text-black border-teal-500' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-teal-500'}`}
                          >
                             {s.ticker}
                          </button>
                       ))}
                    </div>
                 </div>
                 <AIInsightPanel ticker={selectedStock} lang={lang} />
                 <div className="finviz-card p-4 bg-teal-500/5 border-teal-500/20">
                    <h4 className="text-[10px] font-black uppercase text-teal-500 mb-2">Technical Summary</h4>
                    <div className="space-y-1 text-[10px]">
                       <p>SMA(20): <span className="text-green-500 font-bold">Above</span></p>
                       <p>SMA(50): <span className="text-green-500 font-bold">Above</span></p>
                       <p>SMA(200): <span className="text-green-500 font-bold">Above</span></p>
                       <p className="mt-2 text-[var(--text-muted)] italic">"The stock is in a strong uptrend with multiple technical confirmations."</p>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'pricing' && (
            <motion.div 
              key="pricing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-8 space-y-10 pricing-section"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-black uppercase tracking-tighter">{t.pricing}</h2>
                <p className="text-[var(--text-secondary)] text-sm">Professional tools for shariah financial analysis</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {[
                  { title: t.trial, price: '0', desc: t.trialDesc, features: ['Basic Screener', 'Real-time Charts', 'Community Access'], button: 'Get Started' },
                  { title: t.pro, price: '69k', desc: t.forActiveTraders, features: [t.unlimitedAiAnalysis, t.advancedFilters, t.customAlerts, t.adFreeExperience], button: t.subscribePro, popular: true },
                  { title: t.elite, price: '199k', desc: t.forInstitutionalTraders, features: ['Everything in Pro', 'API Access', 'Insider Trading Alerts', 'Priority Support'], button: t.subscribeElite },
                ].map((plan, i) => (
                  <div key={i} className={`bg-[var(--bg-secondary)] rounded-xl border ${plan.popular ? 'border-teal-500 ring-1 ring-teal-500' : 'border-[var(--border-color)]'} p-8 flex flex-col relative`}>
                    {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase">Most Popular</div>}
                    <div className="space-y-1 mb-6">
                      <h3 className="text-xl font-bold uppercase">{plan.title}</h3>
                      <p className="text-[var(--text-secondary)] text-xs">{plan.desc}</p>
                    </div>
                    <div className="text-4xl font-black mb-6">
                      Rp{plan.price}<span className="text-sm text-[var(--text-secondary)] font-normal">/{t.month}</span>
                    </div>
                    <ul className="space-y-3 text-[13px] text-[var(--text-secondary)] flex-1 mb-8">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-teal-500 rounded-full" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button 
                      onClick={() => alert('Redirecting to payment...')}
                      className={`w-full py-3 rounded-lg font-bold text-sm transition-all ${plan.popular ? 'bg-teal-500 text-black hover:bg-teal-400' : 'bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-teal-500'}`}
                    >
                      {plan.button}
                    </button>
                  </div>
                ))}
              </div>

              {/* Q&A Section */}
              <div className="max-w-4xl mx-auto space-y-6 mt-12">
                <h3 className="text-2xl font-black text-center uppercase tracking-tighter">Frequently Asked Questions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      q: 'Apakah AI analysis benar-benar akurat?',
                      a: 'AI kami menggunakan machine learning terkini dengan akurasi 85%+ untuk analisis teknikal dan fundamental.'
                    },
                    {
                      q: 'Bisakah saya cancel subscription kapan saja?',
                      a: 'Tentu! Kamu bisa cancel subscription kapan saja tanpa penalty. Refund pro-rated untuk bulan berjalan.'
                    },
                    {
                      q: 'Apakah data saham real-time?',
                      a: 'Ya, kami sediakan data real-time dari IDX dengan delay minimal 1 menit untuk akurasi maksimal.'
                    },
                    {
                      q: 'Bagaimana dengan keamanan data?',
                      a: 'Data kamu dienkripsi end-to-end dan kami compliant dengan GDPR dan kebijakan privasi Indonesia.'
                    }
                  ].map((faq, i) => (
                    <div key={i} className="bg-[var(--bg-secondary)] rounded-lg p-6 border border-[var(--border-color)]">
                      <h4 className="font-bold text-teal-500 mb-2">{faq.q}</h4>
                      <p className="text-sm text-[var(--text-secondary)]">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Section */}
              <div className="max-w-2xl mx-auto text-center space-y-4 bg-[var(--bg-secondary)] rounded-xl p-8 border border-[var(--border-color)]">
                <h3 className="text-xl font-black uppercase tracking-tighter text-teal-500">Need Help?</h3>
                <p className="text-[var(--text-secondary)]">Team support kami siap bantu kamu 24/7</p>
                <div className="space-y-3">
                  <a 
                    href="mailto:blublub.official@zohomail.com" 
                    className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 text-black rounded-lg font-bold hover:bg-teal-400 transition-all"
                  >
                    Contact Support
                  </a>
                  <p className="text-xs text-[var(--text-muted)]">
                    📧 blublub.official@zohomail.com
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Placeholder sections for other navigation items */}
          {['news', 'maps', 'groups', 'portfolio', 'insider', 'calendar', 'account'].includes(activeSection) && (
            <motion.div 
              key={activeSection}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="finviz-card p-4 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2">
                <h2 className="text-sm font-black uppercase tracking-tighter flex items-center gap-2">
                  {activeSection === 'news' && <Newspaper size={16} className="text-teal-500" />}
                  {activeSection === 'maps' && <MapIcon size={16} className="text-teal-500" />}
                  {activeSection === 'groups' && <LayoutGrid size={16} className="text-teal-500" />}
                  {activeSection === 'portfolio' && <Briefcase size={16} className="text-teal-500" />}
                  {activeSection === 'insider' && <Users size={16} className="text-teal-500" />}
                  {activeSection === 'calendar' && <Calendar size={16} className="text-teal-500" />}
                  {activeSection === 'account' && <UserIcon size={16} className="text-teal-500" />}
                  {t[activeSection as keyof typeof t.en] || activeSection}
                </h2>
                <div className="flex gap-2">
                   <button className="px-2 py-1 bg-teal-500/10 text-teal-500 text-[10px] font-bold rounded border border-teal-500/20">{t.aiAnalysis}</button>
                   <button className="px-2 py-1 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-[10px] font-bold rounded border border-[var(--border-color)]">Export CSV</button>
                </div>
              </div>

              {activeSection === 'news' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-black uppercase text-teal-500">Market News</h3>
                    {[...Array(15)].map((_, i) => (
                      <div key={i} className="flex gap-2 text-[11px] border-b border-[var(--border-color)] py-1 hover:bg-teal-500/5 cursor-pointer">
                        <span className="text-[var(--text-muted)] whitespace-nowrap">10:45 AM</span>
                        <span className="font-bold text-teal-500">IDX</span>
                        <span className="truncate">IHSG Sesi I Menguat, Sektor Perbankan Syariah Jadi Penopang Utama...</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-black uppercase text-teal-500">{t.aiAnalysisFeed}</h3>
                    <AIInsightPanel ticker="IHSG" lang={lang} />
                    <AIInsightPanel ticker="BRIS" lang={lang} />
                    <AIInsightPanel ticker="TLKM" lang={lang} />
                  </div>
                </div>
              )}

              {activeSection === 'insider' && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  <div className="lg:col-span-3 overflow-x-auto finviz-card">
                    <table className="w-full finviz-table">
                      <thead>
                        <tr>
                          <th>Ticker</th>
                          <th>Owner</th>
                          <th>Relationship</th>
                          <th>Date</th>
                          <th>Transaction</th>
                          <th>Cost</th>
                          <th>#Shares</th>
                          <th>Value ($)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {STOCKS_DATA.slice(0, 15).map((s, i) => (
                          <tr key={i} className="hover:bg-teal-500/5">
                            <td className="font-bold text-teal-500">{s.ticker}</td>
                            <td>{i % 2 === 0 ? 'Hartono Family' : 'Widjaja Family'}</td>
                            <td>Director</td>
                            <td>Mar 30</td>
                            <td className={i % 3 === 0 ? 'text-red-500' : 'text-green-500'}>{i % 3 === 0 ? 'Sale' : 'Buy'}</td>
                            <td>{s.price}</td>
                            <td>{(Math.random() * 1000).toFixed(0)}K</td>
                            <td>{(Math.random() * 10).toFixed(1)}M</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeSection === 'calendar' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 overflow-x-auto">
                    <table className="w-full finviz-table">
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>Release</th>
                          <th>Impact</th>
                          <th>For</th>
                          <th>Actual</th>
                          <th>Expected</th>
                          <th>Prior</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { time: '09:00 AM', event: 'Inflation Rate YoY', impact: 'High', for: 'Mar', actual: '2.75%', expected: '2.60%', prior: '2.50%' },
                          { time: '11:30 AM', event: 'Interest Rate Decision', impact: 'High', for: 'Apr', actual: '6.00%', expected: '6.00%', prior: '6.00%' },
                          { time: '02:00 PM', event: 'Foreign Exchange Reserves', impact: 'Med', for: 'Mar', actual: '$145B', expected: '$144B', prior: '$143B' },
                        ].map((e, i) => (
                          <tr key={i}>
                            <td>{e.time}</td>
                            <td className="font-bold">{e.event}</td>
                            <td><span className={`px-1 rounded text-[9px] text-white ${e.impact === 'High' ? 'bg-red-500' : 'bg-yellow-500'}`}>{e.impact}</span></td>
                            <td>{e.for}</td>
                            <td className="text-green-500 font-bold">{e.actual}</td>
                            <td>{e.expected}</td>
                            <td>{e.prior}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="space-y-4">
                    <AIInsightPanel ticker="ECONOMY" lang={lang} />
                    <div className="finviz-card p-3 bg-teal-500/5 border-teal-500/20">
                      <h4 className="text-[10px] font-black uppercase mb-2">Market Sentiment</h4>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 w-[65%]" />
                      </div>
                      <div className="flex justify-between text-[9px] mt-1">
                        <span>Bullish 65%</span>
                        <span>Bearish 35%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'portfolio' && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 portfolio-section">
                  <div className="lg:col-span-3 space-y-4">
                    <AIInsightPanel ticker="PORTFOLIO" type="fund" complex={true} lang={lang} />
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="finviz-card p-3">
                        <p className="text-[9px] uppercase text-[var(--text-muted)]">Total Value</p>
                        <p className="text-lg font-black">Rp 1.240.000.000</p>
                      </div>
                      <div className="finviz-card p-3">
                        <p className="text-[9px] uppercase text-[var(--text-muted)]">Day Gain</p>
                        <p className="text-lg font-black text-green-500">+Rp 12.450.000 (1.2%)</p>
                      </div>
                      <div className="finviz-card p-3">
                        <p className="text-[9px] uppercase text-[var(--text-muted)]">Total Gain</p>
                        <p className="text-lg font-black text-green-500">+Rp 145.000.000 (13.2%)</p>
                      </div>
                      <div className="finviz-card p-3">
                        <p className="text-[9px] uppercase text-[var(--text-muted)]">Cash Balance</p>
                        <p className="text-lg font-black">Rp 45.000.000</p>
                      </div>
                    </div>
                    <div className="overflow-x-auto finviz-card">
                      <table className="w-full finviz-table">
                        <thead>
                          <tr>
                            <th>Ticker</th>
                            <th>Shares</th>
                            <th>Avg Cost</th>
                            <th>Last Price</th>
                            <th>Market Value</th>
                            <th>Gain/Loss</th>
                            <th>% Gain</th>
                            <th>Weight</th>
                          </tr>
                        </thead>
                        <tbody>
                          {STOCKS_DATA.slice(0, 5).map((s, i) => (
                            <tr key={i}>
                              <td className="font-bold text-teal-500">{s.ticker}</td>
                              <td>10.000</td>
                              <td>{(s.price * 0.9).toFixed(0)}</td>
                              <td>{s.price}</td>
                              <td>{(s.price * 10000).toLocaleString()}</td>
                              <td className="text-green-500">+{(s.price * 1000).toLocaleString()}</td>
                              <td className="text-green-500">+11.1%</td>
                              <td>20%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="space-y-4">
                     <AIInsightPanel ticker="PORTFOLIO" lang={lang} />
                     <div className="finviz-card p-4 space-y-3">
                        <h4 className="text-[10px] font-black uppercase text-teal-500 border-b border-[var(--border-color)] pb-1">{t.aiPortfolioOptimization}</h4>
                        <p className="text-[10px] text-[var(--text-secondary)]" dangerouslySetInnerHTML={{ __html: t.aiPortfolioRec }}></p>
                        <button className="w-full py-2 bg-teal-500 text-black text-[10px] font-black rounded uppercase">Rebalance Now</button>
                     </div>
                  </div>
                </div>
              )}

              {activeSection === 'groups' && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {['Financials', 'Energy', 'Basic Materials', 'Consumer Staples', 'Healthcare', 'Technology'].map((sector, i) => (
                      <div key={i} className="finviz-card p-3 space-y-2">
                        <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-1">
                          <h4 className="text-[11px] font-black uppercase">{sector}</h4>
                          <span className={`text-[10px] font-bold ${i % 2 === 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {i % 2 === 0 ? '+' : '-'}{(Math.random() * 2).toFixed(2)}%
                          </span>
                        </div>
                        <div className="space-y-1">
                          {STOCKS_DATA.filter(s => s.sector === sector).slice(0, 3).map((s, j) => (
                            <div key={j} className="flex justify-between text-[10px]">
                              <span>{s.ticker}</span>
                              <span className={s.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}>{s.changePercent}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                     <AIInsightPanel ticker="SECTORS" lang={lang} />
                     <div className="finviz-card p-4 bg-teal-500/5 border-teal-500/20">
                        <h4 className="text-[10px] font-black uppercase text-teal-500 mb-2">{t.sectorRotation}</h4>
                        <p className="text-[10px] text-[var(--text-secondary)]" dangerouslySetInnerHTML={{ __html: t.aiSectorRotation }}></p>
                     </div>
                  </div>
                </div>
              )}

              {activeSection === 'maps' && (
                <div className="space-y-4">
                   <div className="finviz-card p-4 bg-[var(--bg-tertiary)] h-[500px] flex items-center justify-center relative">
                      <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-1 p-1">
                         {STOCKS_DATA.map((s, i) => (
                            <div 
                              key={i} 
                              className={`flex flex-col items-center justify-center p-2 rounded border border-white/10 transition-all cursor-pointer hover:brightness-125 ${s.changePercent >= 0 ? 'bg-green-900/80' : 'bg-red-900/80'}`}
                              style={{ opacity: Math.abs(s.changePercent) / 5 + 0.3 }}
                            >
                               <span className="text-white font-black text-xs">{s.ticker}</span>
                               <span className="text-white/70 text-[9px]">{s.changePercent}%</span>
                            </div>
                         ))}
                      </div>
                      <div className="z-10 bg-black/50 backdrop-blur p-4 rounded-lg border border-teal-500/30 text-center">
                         <h3 className="text-lg font-black uppercase text-teal-500">Interactive Market Map</h3>
                         <p className="text-xs text-white/70">Visualizing Shariah Market Performance</p>
                      </div>
                   </div>
                   <AIInsightPanel ticker="MARKET MAP" lang={lang} />
                </div>
              )}

              {activeSection === 'account' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="finviz-card p-6 space-y-6">
                      <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-4">
                        <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center text-black text-2xl font-black">
                          {userEmail[0].toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-black">{userEmail.split('@')[0]}</h3>
                          <p className="text-xs text-[var(--text-muted)]">{userEmail}</p>
                          <span className="mt-1 inline-block px-2 py-0.5 bg-teal-500 text-black text-[9px] font-black rounded uppercase">Elite Member</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase text-teal-500">Profile Settings</h4>
                          <div className="space-y-3">
                            <div className="space-y-1">
                              <label className="text-[9px] uppercase text-[var(--text-muted)]">Display Name</label>
                              <input type="text" defaultValue={userEmail.split('@')[0]} className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded px-3 py-2 text-xs focus:outline-none focus:border-teal-500" />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] uppercase text-[var(--text-muted)]">Email Address</label>
                              <input type="email" defaultValue={userEmail} className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded px-3 py-2 text-xs focus:outline-none focus:border-teal-500" />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase text-teal-500">Security & Privacy</h4>
                          <div className="space-y-3">
                            <button className="w-full py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs font-bold rounded hover:bg-[var(--bg-primary)] transition-all">Change Password</button>
                            <button className="w-full py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs font-bold rounded hover:bg-[var(--bg-primary)] transition-all">Enable Two-Factor Auth</button>
                            <button className="w-full py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-xs font-bold rounded hover:bg-[var(--bg-primary)] transition-all">Privacy Dashboard</button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-color)]">
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase text-teal-500">Notification Settings</h4>
                          <div className="space-y-2">
                             {['Email Alerts', 'Push Notifications', 'Weekly Reports', 'Price Alerts'].map((item, i) => (
                               <div key={i} className="flex items-center justify-between">
                                  <span className="text-xs">{item}</span>
                                  <div className="w-8 h-4 bg-teal-500/20 rounded-full relative cursor-pointer">
                                     <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-teal-500 rounded-full"></div>
                                  </div>
                               </div>
                             ))}
                          </div>
                        </div>
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase text-teal-500">Connected Services</h4>
                          <div className="space-y-2">
                             <div className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)]">
                                <span className="text-xs">Google Account</span>
                                <span className="text-[9px] text-green-500 font-bold uppercase">Connected</span>
                             </div>
                             <div className="flex items-center justify-between p-2 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)]">
                                <span className="text-xs">TradingView</span>
                                <button className="text-[9px] text-teal-500 font-bold uppercase">Connect</button>
                             </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="finviz-card p-6 space-y-4">
                      <h4 className="text-[10px] font-black uppercase text-teal-500 border-b border-[var(--border-color)] pb-1">Subscription History</h4>
                      <table className="w-full finviz-table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Plan</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Invoice</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Mar 01, 2026</td>
                            <td>Elite Monthly</td>
                            <td>Rp 199.000</td>
                            <td><span className="text-green-500 font-bold">Paid</span></td>
                            <td><button className="text-teal-500 hover:underline">Download</button></td>
                          </tr>
                          <tr>
                            <td>Feb 01, 2026</td>
                            <td>Elite Monthly</td>
                            <td>Rp 199.000</td>
                            <td><span className="text-green-500 font-bold">Paid</span></td>
                            <td><button className="text-teal-500 hover:underline">Download</button></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="finviz-card p-6 space-y-4">
                      <h4 className="text-[10px] font-black uppercase text-teal-500 border-b border-[var(--border-color)] pb-1">API Access</h4>
                      <p className="text-[10px] text-[var(--text-secondary)]">Use your API key to integrate BluBlub data into your own applications.</p>
                      <div className="space-y-2">
                        <div className="relative">
                          <input type="password" value="sk_live_51Mxxxxxxxxxxxxxx" readOnly className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded px-3 py-2 text-xs font-mono" />
                          <button className="absolute right-2 top-1/2 -translate-y-1/2 text-teal-500 text-[10px] font-bold">Copy</button>
                        </div>
                        <button className="w-full py-2 bg-teal-500 text-black text-[10px] font-black rounded uppercase">Regenerate Key</button>
                      </div>
                    </div>

                    <div className="finviz-card p-6 space-y-4 bg-teal-500/5 border-teal-500/20">
                      <h4 className="text-[10px] font-black uppercase text-teal-500 border-b border-[var(--border-color)] pb-1">{t.aiUsage}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px]">
                          <span>Monthly Credits</span>
                          <span className="font-bold">450 / 500</span>
                        </div>
                        <div className="w-full bg-[var(--bg-tertiary)] h-1 rounded-full overflow-hidden">
                          <div className="bg-teal-500 h-full" style={{ width: '90%' }}></div>
                        </div>
                        <p className="text-[9px] text-[var(--text-muted)] italic">{t.aiCreditsRemaining}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Tour Component */}
      {showTour && <TourComponent lang={lang} onClose={() => setShowTour(false)} />}
      
      {/* Terms & Conditions Modal */}
      {showTerms && <TermsConditionsModal lang={lang} onClose={() => setShowTerms(false)} />}

      {/* Ticker Bar - Indonesian Stock Exchange Live */}
      <TickerBar />

      {/* --- Professional Footer --- */}
      <footer className="bg-[var(--nav-bg)] border-t border-[var(--border-color)] py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[var(--text-muted)] text-[9px]">
            <Info size={12} className="text-teal-500" />
            <p>{t.disclaimer}</p>
          </div>
          <div className="flex gap-4 text-[9px] font-bold uppercase text-[var(--text-muted)]">
             <button 
               onClick={() => setShowTerms(true)}
               className="hover:text-teal-500"
             >
               Privacy Policy
             </button>
             <button 
               onClick={() => setShowTerms(true)}
               className="hover:text-teal-500"
             >
               Terms & Conditions
             </button>
             <a href="mailto:blublub.official@zohomail.com" className="hover:text-teal-500">Contact: blublub.official@zohomail.com</a>
             <span>© 2026 BLUBLUB</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
