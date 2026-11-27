import {
  ActiveMission,
  CheckoutQuestion,
  FractionValue,
  LevelConfig,
  RoadQuizGate,
  ShoppingTask,
  WarungCatalogItem,
} from '../types/game';

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: 'Level 1 · Gampang',
    difficultyLabel: 'Pemula Kelas 3',
    topicSummary: 'Pecahan 1/2, 1/4 & Bilangan Satuan',
    memorizeSeconds: 14,
    shoppingSeconds: 75,
    itemCount: 2,
    roadLength: 100,
    obstacleSpeed: 1,
    description: 'Belanja 2 barang sederhana: mengenal pecahan setengah & seperempat serta berhitung satuan.',
  },
  {
    id: 2,
    name: 'Level 2 · Santai',
    difficultyLabel: 'Belanja Harian',
    topicSummary: 'Pecahan 1/3, 2/4 & Penjumlahan Puluhan',
    memorizeSeconds: 15,
    shoppingSeconds: 80,
    itemCount: 3,
    roadLength: 120,
    obstacleSpeed: 1.15,
    description: 'Tambah ketelitian! 3 barang campuran bilangan bulat dan pecahan potong kue atau gula.',
  },
  {
    id: 3,
    name: 'Level 3 · Lumayan',
    difficultyLabel: 'Hitung Teliti',
    topicSummary: 'Perbandingan Pecahan & Bilangan Ratusan-Ribuan',
    memorizeSeconds: 16,
    shoppingSeconds: 85,
    itemCount: 3,
    roadLength: 135,
    obstacleSpeed: 1.3,
    description: 'Bandingkan pecahan lebih besar/kecil dan hitung total belanja hingga ribuan rupiah.',
  },
  {
    id: 4,
    name: 'Level 4 · Susah',
    difficultyLabel: 'Jagoan Warung',
    topicSummary: 'Penjumlahan Pecahan Penyebut Sama & Kembalian',
    memorizeSeconds: 18,
    shoppingSeconds: 95,
    itemCount: 4,
    roadLength: 150,
    obstacleSpeed: 1.45,
    description: '4 barang pesan Emak! Gabungkan pecahan berpenyebut sama dan hitung kembalian dengan tepat.',
  },
  {
    id: 5,
    name: 'Level 5 · Emak Mode',
    difficultyLabel: 'Juara Matematika',
    topicSummary: 'Operasi Campuran Bilangan Bulat & Pecahan Lengkap',
    memorizeSeconds: 18,
    shoppingSeconds: 100,
    itemCount: 5,
    roadLength: 165,
    obstacleSpeed: 1.6,
    description: 'Tantangan tertinggi! 5 barang belanja sekaligus dengan rintangan ramai dan soal kasir lengkap.',
  },
];

export const WARUNG_CATALOG: WarungCatalogItem[] = [
  {
    id: 'telur',
    name: 'Telur Ayam',
    unit: 'butir',
    kind: 'whole',
    maxWholeQty: 12,
    pricePerUnit: 2000,
    accentColor: '#D97706',
    secondaryColor: '#FEF3C7',
    description: 'Hitung jumlah butir telur bilangan bulat.',
  },
  {
    id: 'jeruk',
    name: 'Jeruk Manis',
    unit: 'buah',
    kind: 'whole',
    maxWholeQty: 10,
    pricePerUnit: 1500,
    accentColor: '#EA580C',
    secondaryColor: '#FFEDD5',
    description: 'Pilih jumlah buah jeruk utuh.',
  },
  {
    id: 'tempe',
    name: 'Tempe Papan',
    unit: 'papan',
    kind: 'whole',
    maxWholeQty: 8,
    pricePerUnit: 3000,
    accentColor: '#92400E',
    secondaryColor: '#FEF3C7',
    description: 'Hitung papan tempe utuh.',
  },
  {
    id: 'bolu',
    name: 'Kue Bolu Pandan',
    unit: 'loyang',
    kind: 'fraction',
    shape: 'circle',
    defaultDenominator: 4,
    pricePerUnit: 8000,
    accentColor: '#059669',
    secondaryColor: '#D1FAE5',
    description: 'Klik potongan kue sesuai pecahan pesanan.',
  },
  {
    id: 'martabak',
    name: 'Martabak Manis',
    unit: 'loyang',
    kind: 'fraction',
    shape: 'circle',
    defaultDenominator: 6,
    pricePerUnit: 12000,
    accentColor: '#B45309',
    secondaryColor: '#FEF3C7',
    description: 'Ambil bagian potongan martabak yang pas.',
  },
  {
    id: 'cokelat',
    name: 'Cokelat Batang',
    unit: 'batang',
    kind: 'fraction',
    shape: 'bar',
    defaultDenominator: 5,
    pricePerUnit: 5000,
    accentColor: '#78350F',
    secondaryColor: '#FDE68A',
    description: 'Pilih kotak pecahan pada batang cokelat.',
  },
  {
    id: 'semangka',
    name: 'Semangka Potong',
    unit: 'buah',
    kind: 'fraction',
    shape: 'circle',
    defaultDenominator: 3,
    pricePerUnit: 9000,
    accentColor: '#DC2626',
    secondaryColor: '#FEE2E2',
    description: 'Ambil irisan semangka sesuai pecahan.',
  },
  {
    id: 'gula',
    name: 'Gula Pasir',
    unit: 'kg',
    kind: 'fraction',
    shape: 'bag',
    defaultDenominator: 4,
    pricePerUnit: 16000,
    accentColor: '#0284C7',
    secondaryColor: '#E0F2FE',
    description: 'Timbang berat gula sesuai pecahan kg.',
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp' + amount.toLocaleString('id-ID');
}

export function formatFraction(f: FractionValue): string {
  return `${f.numerator}/${f.denominator}`;
}

export function fractionToWords(f: FractionValue): string {
  const numWords: Record<number, string> = {
    1: 'satu',
    2: 'dua',
    3: 'tiga',
    4: 'empat',
    5: 'lima',
    6: 'enam',
  };
  const denWords: Record<number, string> = {
    2: 'perdua',
    3: 'pertiga',
    4: 'perempat',
    5: 'perlima',
    6: 'perenam',
  };
  if (f.numerator === 1 && f.denominator === 2) return 'setengah';
  if (f.numerator === 1 && f.denominator === 4) return 'seperempat';
  if (f.numerator === 1 && f.denominator === 3) return 'sepertiga';
  return `${numWords[f.numerator] ?? f.numerator} ${denWords[f.denominator] ?? `per${f.denominator}`}`;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const WHOLE_PRESETS_BY_LEVEL: Record<number, { itemId: string; qtyOptions: number[] }[]> = {
  1: [
    { itemId: 'telur', qtyOptions: [2, 3, 4] },
    { itemId: 'jeruk', qtyOptions: [2, 3, 4] },
  ],
  2: [
    { itemId: 'telur', qtyOptions: [3, 4, 5] },
    { itemId: 'jeruk', qtyOptions: [3, 4, 5] },
    { itemId: 'tempe', qtyOptions: [2, 3] },
  ],
  3: [
    { itemId: 'telur', qtyOptions: [4, 5, 6] },
    { itemId: 'jeruk', qtyOptions: [4, 5, 6] },
    { itemId: 'tempe', qtyOptions: [2, 3, 4] },
  ],
  4: [
    { itemId: 'telur', qtyOptions: [5, 6, 8] },
    { itemId: 'jeruk', qtyOptions: [4, 6] },
    { itemId: 'tempe', qtyOptions: [3, 4] },
  ],
  5: [
    { itemId: 'telur', qtyOptions: [6, 8, 10] },
    { itemId: 'jeruk', qtyOptions: [4, 6, 8] },
    { itemId: 'tempe', qtyOptions: [3, 4, 5] },
  ],
};

const FRACTION_PRESETS_BY_LEVEL: Record<
  number,
  { itemId: string; fractions: FractionValue[] }[]
> = {
  1: [
    { itemId: 'bolu', fractions: [{ numerator: 1, denominator: 2 }, { numerator: 1, denominator: 4 }] },
    { itemId: 'gula', fractions: [{ numerator: 1, denominator: 2 }, { numerator: 1, denominator: 4 }] },
  ],
  2: [
    { itemId: 'bolu', fractions: [{ numerator: 2, denominator: 4 }, { numerator: 3, denominator: 4 }] },
    { itemId: 'semangka', fractions: [{ numerator: 1, denominator: 3 }, { numerator: 2, denominator: 3 }] },
    { itemId: 'gula', fractions: [{ numerator: 1, denominator: 2 }, { numerator: 3, denominator: 4 }] },
  ],
  3: [
    { itemId: 'cokelat', fractions: [{ numerator: 2, denominator: 5 }, { numerator: 3, denominator: 5 }] },
    { itemId: 'bolu', fractions: [{ numerator: 3, denominator: 4 }, { numerator: 2, denominator: 4 }] },
    { itemId: 'semangka', fractions: [{ numerator: 2, denominator: 3 }] },
  ],
  4: [
    { itemId: 'martabak', fractions: [{ numerator: 2, denominator: 6 }, { numerator: 4, denominator: 6 }, { numerator: 5, denominator: 6 }] },
    { itemId: 'cokelat', fractions: [{ numerator: 3, denominator: 5 }, { numerator: 4, denominator: 5 }] },
    { itemId: 'gula', fractions: [{ numerator: 3, denominator: 4 }, { numerator: 1, denominator: 2 }] },
  ],
  5: [
    { itemId: 'martabak', fractions: [{ numerator: 5, denominator: 6 }, { numerator: 3, denominator: 6 }] },
    { itemId: 'cokelat', fractions: [{ numerator: 4, denominator: 5 }, { numerator: 2, denominator: 5 }] },
    { itemId: 'bolu', fractions: [{ numerator: 3, denominator: 4 }] },
    { itemId: 'gula', fractions: [{ numerator: 3, denominator: 4 }, { numerator: 1, denominator: 4 }] },
  ],
};

function buildRoadGates(levelId: number): RoadQuizGate[] {
  const pool: RoadQuizGate[] = [
    {
      id: 'rg-1',
      topic: 'Bilangan Bulat',
      prompt: 'Lengkapi garis bilangan: 12, 14, ..., 18, 20. Berapa angka yang hilang?',
      options: ['15', '16', '17'],
      correctIndex: 1,
      explanation: 'Setiap langkah pada garis bilangan meloncat +2, jadi setelah 14 adalah 16!',
      visualType: 'numberline',
      visualNumberLine: { min: 12, max: 20, missing: 16 },
    },
    {
      id: 'rg-2',
      topic: 'Pecahan',
      prompt: 'Sebuah kue dipotong 4 bagian sama besar. Adi makan 1 bagian. Pecahannya adalah...',
      options: ['1/4', '1/2', '3/4'],
      correctIndex: 0,
      explanation: '1 bagian dari 4 potongan sama besar ditulis 1/4 (seperempat).',
      visualType: 'fraction',
      visualFraction: { numerator: 1, denominator: 4 },
    },
    {
      id: 'rg-3',
      topic: 'Bilangan Bulat',
      prompt: 'Hasil dari 25 + 15 - 10 adalah...',
      options: ['20', '30', '40'],
      correctIndex: 1,
      explanation: '25 + 15 = 40, lalu 40 - 10 = 30.',
    },
    {
      id: 'rg-4',
      topic: 'Pecahan',
      prompt: 'Manakah pecahan yang bernilai paling besar?',
      options: ['1/4', '1/3', '1/2'],
      correctIndex: 2,
      explanation: 'Jika 1 kue dibagi 2 bagian (1/2), potongannya lebih besar daripada dibagi 3 atau 4.',
      visualType: 'fraction',
      visualFraction: { numerator: 1, denominator: 2 },
    },
    {
      id: 'rg-5',
      topic: 'Bilangan Bulat',
      prompt: 'Pada garis bilangan, bilangan bulat di sebelah kiri 0 disebut bilangan...',
      options: ['Bulat Negatif', 'Pecahan', 'Ribuan'],
      correctIndex: 0,
      explanation: 'Di sebelah kanan 0 adalah bilangan bulat positif, di sebelah kiri 0 adalah bilangan bulat negatif.',
      visualType: 'numberline',
      visualNumberLine: { min: -3, max: 3, highlight: -2 },
    },
    {
      id: 'rg-6',
      topic: 'Pecahan',
      prompt: 'Hasil penjumlahan pecahan 2/5 + 1/5 adalah...',
      options: ['3/10', '3/5', '2/5'],
      correctIndex: 1,
      explanation: 'Penyebutnya sudah sama (5), jadi tinggal jumlahkan pembilangnya: 2 + 1 = 3, hasilnya 3/5.',
      visualType: 'fraction',
      visualFraction: { numerator: 3, denominator: 5 },
    },
  ];

  const count = levelId >= 3 ? 3 : 2;
  return shuffle(pool).slice(0, count);
}

function buildCheckoutQuestions(
  levelId: number,
  totalBill: number,
  paidAmount: number
): CheckoutQuestion[] {
  const change = paidAmount - totalBill;

  const changeDistractor1 = change + 1000;
  const changeDistractor2 = Math.max(500, change - 1000);
  const changeDistractor3 = change + 500;

  const changeOptions = shuffle([
    { label: formatRupiah(change), value: String(change) },
    { label: formatRupiah(changeDistractor1), value: String(changeDistractor1) },
    { label: formatRupiah(changeDistractor2), value: String(changeDistractor2) },
    { label: formatRupiah(changeDistractor3), value: String(changeDistractor3) },
  ]);

  const moneyQuestion: CheckoutQuestion = {
    id: 'cq-money',
    topic: 'Bilangan Bulat',
    prompt: `Total belanjaanmu ${formatRupiah(totalBill)}. Kamu membayar dengan uang ${formatRupiah(paidAmount)}. Berapa uang kembaliannya?`,
    hintText: `Hitung pengurangan bilangan bulat: ${paidAmount.toLocaleString('id-ID')} - ${totalBill.toLocaleString('id-ID')}.`,
    options: changeOptions,
    correctValue: String(change),
    explanation: `Uang ${formatRupiah(paidAmount)} dikurangi total belanja ${formatRupiah(totalBill)} = ${formatRupiah(change)}.`,
    visualAid: {
      type: 'money_change',
      paid: paidAmount,
      total: totalBill,
    },
  };

  const fractionBankByLevel: Record<number, CheckoutQuestion[]> = {
    1: [
      {
        id: 'cq-f1',
        topic: 'Pecahan',
        prompt: 'Bu RT memotong kue menjadi 2 bagian sama besar, lalu memberi kamu 1 bagian. Pecahannya adalah...',
        hintText: 'Pembilang = bagian yang diambil (1), Penyebut = jumlah semua potongan (2).',
        options: [
          { label: '1/2', value: '1/2' },
          { label: '1/4', value: '1/4' },
          { label: '2/2', value: '2/2' },
          { label: '2/1', value: '2/1' },
        ],
        correctValue: '1/2',
        explanation: '1 bagian dari 2 potong kue sama besar disebut 1/2 (setengah).',
        visualAid: {
          type: 'fraction_add',
          a: { numerator: 1, denominator: 2 },
          b: { numerator: 0, denominator: 2 },
          op: '+',
        },
      },
    ],
    2: [
      {
        id: 'cq-f2',
        topic: 'Pecahan',
        prompt: 'Di piring ada 1/4 loyang kue pandan dan 2/4 loyang kue cokelat. Berapa jumlah bagian kue seluruhnya?',
        hintText: 'Penyebutnya sama-sama 4, cukup jumlahkan angka pembilang di atasnya (1 + 2).',
        options: [
          { label: '3/4 loyang', value: '3/4' },
          { label: '3/8 loyang', value: '3/8' },
          { label: '2/4 loyang', value: '2/4' },
          { label: '4/4 loyang', value: '4/4' },
        ],
        correctValue: '3/4',
        explanation: '1/4 + 2/4 = (1 + 2)/4 = 3/4 loyang.',
        visualAid: {
          type: 'fraction_add',
          a: { numerator: 1, denominator: 4 },
          b: { numerator: 2, denominator: 4 },
          op: '+',
        },
      },
    ],
    3: [
      {
        id: 'cq-f3',
        topic: 'Pecahan',
        prompt: 'Emak membawa 1/2 kg gula, sedangkan Bu RT menimbang 1/4 kg gula. Manakah yang lebih berat?',
        hintText: 'Bandingkan besar daerah berwarna pada gambar 1/2 dan 1/4!',
        options: [
          { label: '1/2 kg lebih berat', value: '1/2' },
          { label: '1/4 kg lebih berat', value: '1/4' },
          { label: 'Keduanya sama berat', value: 'sama' },
          { label: 'Tidak bisa dibandingkan', value: 'none' },
        ],
        correctValue: '1/2',
        explanation: '1/2 sama dengan 2/4, sehingga 1/2 kg lebih besar/berat daripada 1/4 kg.',
        visualAid: {
          type: 'fraction_compare',
          a: { numerator: 1, denominator: 2 },
          b: { numerator: 1, denominator: 4 },
        },
      },
    ],
    4: [
      {
        id: 'cq-f4',
        topic: 'Pecahan',
        prompt: 'Bu RT punya 5/6 loyang martabak. Kamu membeli 2/6 loyang. Berapa sisa martabak Bu RT sekarang?',
        hintText: 'Kurangkan pembilang dengan penyebut tetap 6: (5 - 2)/6.',
        options: [
          { label: '3/6 loyang', value: '3/6' },
          { label: '2/6 loyang', value: '2/6' },
          { label: '3/12 loyang', value: '3/12' },
          { label: '4/6 loyang', value: '4/6' },
        ],
        correctValue: '3/6',
        explanation: '5/6 - 2/6 = (5 - 2)/6 = 3/6 loyang.',
        visualAid: {
          type: 'fraction_add',
          a: { numerator: 5, denominator: 6 },
          b: { numerator: 2, denominator: 6 },
          op: '-',
        },
      },
    ],
    5: [
      {
        id: 'cq-f5',
        topic: 'Pecahan',
        prompt: 'Kamu membeli 2/5 batang cokelat untuk adik dan 2/5 batang lagi untuk kakak. Berapa total cokelat yang dibeli?',
        hintText: 'Tambahkan pembilang pecahan berpenyebut 5: 2/5 + 2/5.',
        options: [
          { label: '4/5 batang', value: '4/5' },
          { label: '4/10 batang', value: '4/10' },
          { label: '3/5 batang', value: '3/5' },
          { label: '5/5 batang', value: '5/5' },
        ],
        correctValue: '4/5',
        explanation: '2/5 + 2/5 = (2 + 2)/5 = 4/5 batang cokelat.',
        visualAid: {
          type: 'fraction_add',
          a: { numerator: 2, denominator: 5 },
          b: { numerator: 2, denominator: 5 },
          op: '+',
        },
      },
    ],
  };

  const fracQ = pickRandom(fractionBankByLevel[levelId] ?? fractionBankByLevel[1]);
  return [fracQ, moneyQuestion];
}

export function createMission(level: LevelConfig, playerName: string): ActiveMission {
  const wholePool = shuffle(WHOLE_PRESETS_BY_LEVEL[level.id] ?? WHOLE_PRESETS_BY_LEVEL[1]);
  const fracPool = shuffle(FRACTION_PRESETS_BY_LEVEL[level.id] ?? FRACTION_PRESETS_BY_LEVEL[1]);

  // Balance both whole numbers and fractions on every level
  const wholeCount = Math.floor(level.itemCount / 2);
  const fracCount = level.itemCount - wholeCount;

  const tasks: ShoppingTask[] = [];

  for (let i = 0; i < wholeCount; i++) {
    const preset = wholePool[i % wholePool.length];
    const catalog = WARUNG_CATALOG.find((c) => c.id === preset.itemId)!;
    const qty = pickRandom(preset.qtyOptions);
    tasks.push({
      itemId: catalog.id,
      itemName: catalog.name,
      unit: catalog.unit,
      kind: 'whole',
      targetWholeQty: qty,
      accentColor: catalog.accentColor,
      secondaryColor: catalog.secondaryColor,
      spokenLabel: `${qty} ${catalog.unit} ${catalog.name}`,
      displayLabel: `${qty} ${catalog.unit} ${catalog.name}`,
      subtotal: qty * catalog.pricePerUnit,
    });
  }

  for (let i = 0; i < fracCount; i++) {
    const preset = fracPool[i % fracPool.length];
    const catalog = WARUNG_CATALOG.find((c) => c.id === preset.itemId)!;
    const frac = pickRandom(preset.fractions);
    const roundedSubtotal = Math.round((catalog.pricePerUnit * frac.numerator) / frac.denominator / 500) * 500;
    tasks.push({
      itemId: catalog.id,
      itemName: catalog.name,
      unit: catalog.unit,
      kind: 'fraction',
      targetFraction: frac,
      shape: catalog.shape,
      accentColor: catalog.accentColor,
      secondaryColor: catalog.secondaryColor,
      spokenLabel: `${fractionToWords(frac)} ${catalog.unit} ${catalog.name}`,
      displayLabel: `${formatFraction(frac)} ${catalog.unit} ${catalog.name}`,
      subtotal: roundedSubtotal,
    });
  }

  const orderedTasks = shuffle(tasks);
  const totalBill = orderedTasks.reduce((sum, t) => sum + t.subtotal, 0);

  // Pick a clean Indonesian Rupiah note above totalBill (10k, 20k, 50k, 100k)
  const notes = [10000, 20000, 30000, 40000, 50000, 100000];
  const paidAmount = notes.find((n) => n > totalBill) ?? Math.ceil((totalBill + 5000) / 10000) * 10000;

  return {
    level,
    playerName: playerName.trim() || 'Adik Pintar',
    tasks: orderedTasks,
    roadGates: buildRoadGates(level.id),
    checkoutQuestions: buildCheckoutQuestions(level.id, totalBill, paidAmount),
    paidAmount,
    totalBill,
  };
}
