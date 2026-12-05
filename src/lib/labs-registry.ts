export interface Lab {
  id: string;
  issueNumber: string;
  slug: string;
  titleTr: string;
  titleEn: string;
  descriptionTr: string;
  descriptionEn: string;
  route: string;
  tags: string[];
  publishedAt: string;
}

export const labsRegistry: Lab[] = [
  // Issue 001 — Origins of Intelligence
  {
    id: '001.1',
    issueNumber: '001',
    slug: 'action-potential',
    titleTr: 'Aksiyon Potansiyeli Simülatörü',
    titleEn: 'Action Potential Simulator',
    descriptionTr: 'Nöron zarı potansiyelinin interaktif gösterimi — depolarizasyon, repolarizasyon ve hiperpolarizasyon fazları',
    descriptionEn: 'Interactive illustration of neuron membrane potential — depolarization, repolarization and hyperpolarization phases',
    route: '/labs/action-potential',
    tags: ['neuroscience', 'electrophysiology'],
    publishedAt: '2024-01-01',
  },
  {
    id: '001.2',
    issueNumber: '001',
    slug: 'sodium-potassium-pump',
    titleTr: 'Sodyum-Potasyum Pompası',
    titleEn: 'Sodium-Potassium Pump',
    descriptionTr: 'Na⁺/K⁺-ATPaz döngüsünün adım adım animasyonu — iyon gradyanlarının nasıl korunduğu',
    descriptionEn: 'Step-by-step animation of the Na⁺/K⁺-ATPase cycle — how ionic gradients are maintained',
    route: '/labs/sodium-potassium-pump',
    tags: ['neuroscience', 'membrane-biology'],
    publishedAt: '2024-01-01',
  },
  {
    id: '001.3',
    issueNumber: '001',
    slug: 'neural-integration',
    titleTr: 'Nöral İntegrasyon Modeli',
    titleEn: 'Neural Integration Model',
    descriptionTr: 'EPSP ve IPSP girişlerinin temporal ve spatial toplamlaması — nöron ne zaman ateşler?',
    descriptionEn: 'Temporal and spatial summation of EPSP and IPSP inputs — when does a neuron fire?',
    route: '/labs/neural-integration',
    tags: ['neuroscience', 'synaptic-physiology'],
    publishedAt: '2024-01-01',
  },
  {
    id: '001.4',
    issueNumber: '001',
    slug: 'hebbian-learning',
    titleTr: 'Hebbian Öğrenme Kuralı',
    titleEn: 'Hebbian Learning Rule',
    descriptionTr: 'Δw = η·x·y kuralının interaktif gösterimi ve Oja kuralı ile karşılaştırma',
    descriptionEn: 'Interactive demonstration of the Δw = η·x·y rule and comparison with Oja\'s rule',
    route: '/labs/hebbian-learning',
    tags: ['neuroscience', 'learning', 'synaptic-plasticity'],
    publishedAt: '2024-01-01',
  },
  {
    id: '001.5',
    issueNumber: '001',
    slug: 'threshold-neuron',
    titleTr: 'McCulloch-Pitts Eşik Nöronu',
    titleEn: 'McCulloch-Pitts Threshold Neuron',
    descriptionTr: '1943 modelinin interaktif gösterimi — AND, OR, NOT kapıları ve XOR sınırı',
    descriptionEn: 'Interactive demonstration of the 1943 model — AND, OR, NOT gates and the XOR limitation',
    route: '/labs/threshold-neuron',
    tags: ['neural-networks', 'logic-gates', 'history'],
    publishedAt: '2024-01-01',
  },
  // Issue 002 — Information Theory
  {
    id: '002.1',
    issueNumber: '002',
    slug: 'self-information',
    titleTr: 'Öz-Bilgi Hesaplayıcı',
    titleEn: 'Self-Information Calculator',
    descriptionTr: 'I(x) = −log₂ P(x) formülünü interaktif olarak keşfedin — nadir olaylar neden daha fazla bilgi taşır?',
    descriptionEn: 'Explore I(x) = −log₂ P(x) interactively — why do rare events carry more information?',
    route: '/labs/self-information',
    tags: ['information-theory', 'shannon', 'probability'],
    publishedAt: '2024-01-15',
  },
  {
    id: '002.2',
    issueNumber: '002',
    slug: 'shannon-entropy',
    titleTr: 'Shannon Entropi Simülatörü',
    titleEn: 'Shannon Entropy Simulator',
    descriptionTr: 'H(X) = −Σ pᵢ log₂ pᵢ — belirsizliğin ölçüsünü dağılımları değiştirerek keşfedin',
    descriptionEn: 'H(X) = −Σ pᵢ log₂ pᵢ — explore the measure of uncertainty by changing distributions',
    route: '/labs/shannon-entropy',
    tags: ['information-theory', 'entropy', 'probability'],
    publishedAt: '2024-01-15',
  },
  {
    id: '002.3',
    issueNumber: '002',
    slug: 'binary-encoding',
    titleTr: 'İkili Kodlama Dönüştürücü',
    titleEn: 'Binary Encoding Converter',
    descriptionTr: 'Ondalık sayıları ve karakterleri ikili gösterime dönüştürün — bit, bayt ve entropi arasındaki fark',
    descriptionEn: 'Convert decimals and characters to binary — the difference between bits, bytes, and information entropy',
    route: '/labs/binary-encoding',
    tags: ['information-theory', 'encoding', 'digital'],
    publishedAt: '2024-01-15',
  },
  {
    id: '002.4',
    issueNumber: '002',
    slug: 'communication-channel',
    titleTr: 'İletişim Kanalı Modeli',
    titleEn: 'Communication Channel Model',
    descriptionTr: 'İkili simetrik kanal (BSC) üzerinden bit iletimi — kanal kapasitesi C = 1 − H₂(p)',
    descriptionEn: 'Bit transmission over a Binary Symmetric Channel (BSC) — channel capacity C = 1 − H₂(p)',
    route: '/labs/communication-channel',
    tags: ['information-theory', 'channel-capacity', 'coding'],
    publishedAt: '2024-01-15',
  },
  {
    id: '002.5',
    issueNumber: '002',
    slug: 'mutual-information',
    titleTr: 'Karşılıklı Bilgi',
    titleEn: 'Mutual Information',
    descriptionTr: 'I(X;Y) — iki rassal değişken arasındaki paylaşılan bilgiyi Venn diyagramı ile görselleştirin',
    descriptionEn: 'I(X;Y) — visualize shared information between two random variables with a Venn diagram',
    route: '/labs/mutual-information',
    tags: ['information-theory', 'statistics', 'joint-entropy'],
    publishedAt: '2024-01-15',
  },
  {
    id: '002.6',
    issueNumber: '002',
    slug: 'landauer-principle',
    titleTr: 'Landauer İlkesi',
    titleEn: "Landauer's Principle",
    descriptionTr: 'Her bit silme işlemi için minimum enerji maliyeti: Emin = kB · T · ln 2',
    descriptionEn: 'Minimum energy cost per bit erasure: Emin = kB · T · ln 2',
    route: '/labs/landauer-principle',
    tags: ['information-theory', 'thermodynamics', 'physics'],
    publishedAt: '2024-01-15',
  },
];

export function getLabsByIssue(issueNumber: string): Lab[] {
  return labsRegistry.filter(lab => lab.issueNumber === issueNumber);
}

export function getLabBySlug(slug: string): Lab | undefined {
  return labsRegistry.find(lab => lab.slug === slug);
}

export function getAdjacentLabs(slug: string): { prev: Lab | null; next: Lab | null } {
  const index = labsRegistry.findIndex(lab => lab.slug === slug);
  return {
    prev: index > 0 ? labsRegistry[index - 1] : null,
    next: index < labsRegistry.length - 1 ? labsRegistry[index + 1] : null,
  };
}
