import heroSurveyingImg from '../assets/images/hero_surveying_sohag_1793179262991.jpg';
import calibrationLabImg from '../assets/images/service_calibration_lab_1793179263326.jpg';
import totalStationImg from '../assets/images/product_total_station_1793179266100.jpg';
import gnssRtkImg from '../assets/images/product_gnss_rtk_1793179266312.jpg';
import opticalLaserLevelImg from '../assets/images/product_optical_laser_level_1793179268453.jpg';
import soilTestingLabImg from '../assets/images/product_soil_testing_lab_1793179268375.jpg';
import thirdHeroImg from '../assets/images/_NHVmSbqF5fIBSZjhNewBc3WKy7W2rr1mneC7jl2hVcrS4c4vEof2dyaEKSQ6AlGB0T490D9AlWhfSMiraM7vnE040p_WmEF0zjc483Gi0qukkx1XhskJcnEpe4tyuES3x1Dg0rEzfwMyBBE17nnVzTzNb71yzSASpom2F6_c8VzZ91roAbs7aMKS4LNCXWt.jpg';
import { ProductCategory } from '../constants'; 

import levelBoschImg from '../assets/images/level_bosch.webp';
import levelTopconImg from '../assets/images/level_topcon.webp';
import levelSokkiaImg from '../assets/images/level_sokkia.webp';
import levelWisemanImg from '../assets/images/level_wiseman.webp';
import levelRedImg from '../assets/images/level_red.webp';

export const WHATSAPP_NUMBER = '201221111469';
export const WHATSAPP_NUMBER_2 = '201500050459';

export function buildWhatsAppUrl(message, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
export const SITE_IMAGES = {
  heroSurveying: heroSurveyingImg,
  calibrationLab: calibrationLabImg,
  totalStation: totalStationImg,
  gnssRtk: gnssRtkImg,
  opticalLaserLevel: opticalLaserLevelImg,
  soilTestingLab: soilTestingLabImg,

  heroSlides: [
    soilTestingLabImg,
    heroSurveyingImg,
    thirdHeroImg,
  ],
};

export const COMPANY_INFO = {
  arabicName: 'ناشيونال تكنولوجي',
  englishName: 'National Technology',
  city: 'سوهاج، جمهورية مصر العربية',
  fullAddress: 'منطقة الشهيد، مدرسة السادات الابتدائية، أمام مسجد الغياتية، سوهاج',
  coordinatesDms: '26°33\'25"N · 31°41\'42"E',
  utmZone: 'UTM Zone 36R · الصعيد',
  phoneDisplay: '01221111469',
  phoneInternational: '+20 122 111 1469',
  phoneDisplay2: '01500050459',
  phoneInternational2: '+20 150 005 0459',
  email: 'info@national-tech.com',
  workingHours: 'السبت إلى الخميس · 9:00 صباحاً – 8:00 مساءً',
};

export const STATS_DATA = [
  {
    id: 'years',
    numericValue: 14,
    prefix: '+',
    suffix: ' عاماً',
    label: 'خبرة هندسية وميدانية',
    context: 'في مشروعات البنية التحتية بصعيد مصر منذ 2012',
  },
  {
    id: 'projects',
    numericValue: 485,
    prefix: '+',
    suffix: ' مشروع',
    label: 'رفع وتوقيع مساحي منجز',
    context: 'طرق، كباري، شبكات مرافق، وتقسيم أراضٍ بدقة ملليمترية',
  },
  {
    id: 'clients',
    numericValue: 5000,
    prefix: '+',
    suffix: ' جهة وعميل',
    label: 'شركات مقاولات ومكاتب استشارية',
    context: 'في سوهاج وأسيوط وقنا والوادي الجديد والبحر الأحمر',
  },
  {
    id: 'calibrated',
    numericValue: 14000,
    prefix: '+',
    suffix: ' جهاز',
    label: 'تمت معايرته بشهادة معتمدة',
    context: 'داخل معمل المعايرة البصري المتخصص بمقر الشركة',
  },
];

export const SERVICES_DATA = [
  {
    id: 'surveying-works',
    index: '01',
    title: 'الأعمال المساحية المتكاملة ونظم GIS',
    shortSummary:
      'تنفيذ أعمال الرفع الطبوغرافي، التوقيع المساحي الدقيق للمنشآت والطرق، حساب كميات الحفر والردم، وإعداد الخرائط الرقمية ونظم المعلومات الجغرافية.',
    fullDescription:
      'يقوم قطاع المشروعات المساحية في ناشيونال تكنولوجي بتنفيذ كافة المهام الميدانية والمكتبية للمشروعات القومية والخاصة في سوهاج وصعيد مصر، باستخدام أحدث أرصاد الأقمار الصناعية الثابتة والمتحركة (GNSS Static & RTK) ومحطات الرصد المتكاملة بدقة زاوية 1 ثانية.',
    deliverables: [
      'إنشاء وربط شبكات الثوابت الأرضية المعتمدة (Control Networks) بنظام GPS/GNSS',
      'الرفع المساحي التفصيلي والطبوغرافي وإنتاج الخرائط الكنتورية الرقمية',
      'توقيع المحاور الهندسية، القواعد، الخوازيق، مسارات الطرق، وخطوط الانحدار',
      'حساب كميات الحفر والردم وإعداد المستخلصات المساحية ببرامج Civil 3D',
      'بناء قواعد البيانات المكانية والخرائط الموضوعية بنظم المعلومات الجغرافية GIS',
    ],
    whatsappInquiryText:
      'مرحباً ناشيونال تكنولوجي، أرغب في الاستفسار وطلب عرض سعر لأعمال مساحية لمشروع.',
    imageUrl: heroSurveyingImg,
  },
  {
    id: 'calibration-maintenance',
    index: '02',
    title: 'صيانة ومعايرة الأجهزة المساحية',
    shortSummary:
      'معمل بصري مجهز بجهاز الكوليميتور لمعايرة وصيانة أجهزة Total Station وGPS وموازين القامة والليزر، مع إصدار شهادات معايرة معتمدة للاستشاريين.',
    fullDescription:
      'نوفر في مقرنا بسوهاج معملاً هندسياً متكاملاً لصيانة وضبط الزوايا الأفقية والرأسية ووحدات قياس المسافات الإلكترونية (EDM) وتوازي المحاور البصرية، مما يضمن دقة القياس الميداني وقبول الأجهزة لدى المكاتب الاستشارية المشرفة.',
    deliverables: [
      'معايرة محطات الرصد المتكاملة (Total Station) لكافة الماركات العالمية على جهاز Multi-Collimator',
      'اختبار وتحديث برمجيات وهوائيات أجهزة الاستقبال الفضائي GPS / GNSS RTK',
      'ضبط خط النظر وتوازن الكومبنسيتر لموازين القامة الأوتوماتيكية (Auto Level)',
      'ضبط استوائية ومحاور موازين الليزر الدوارة والخطية وأجهزة القياس بالليزر',
      'إصدار شهادة معايرة رسمية موثقة برقم الجهاز التسلسلي وتاريخ الفحص القادم',
    ],
    whatsappInquiryText:
      'مرحباً ناشيونال تكنولوجي، أرغب في حجز موعد لصيانة ومعايرة جهاز مساحي وإصدار شهادة معايرة.',
    imageUrl: calibrationLabImg,
  },
  {
    id: 'practical-training',
    index: '03',
    title: 'الدورات التدريبية العملية للمهندسين والمساحين',
    shortSummary:
      'برامج تدريبية ميدانية ومكتبية مكثفة تؤهل المهندسين وخريجي المساحة للعمل الفوري في المشروعات الكبرى على أحدث الأجهزة والبرامج المساحية.',
    fullDescription:
      'نؤمن بأن المساحة ممارسة ميدانية قبل أن تكون شرحاً نظرياً؛ لذلك صممنا معسكرات تدريبية عملية في مواقع حقيقية يتدرب فيها المشارك بيده على ضبط الأجهزة، الرفع والتوقيع، وسحب البيانات ومعالجتها حتى إخراج اللوحات التنفيذية النهائية.',
    deliverables: [
      'تدريب ميداني كامل على أجهزة التوتال ستيشن (Leica & Sokkia & Topcon)',
      'إعداد وتشغيل منظومات الرصد الفضائي اللحظي RTK (Base & Rover) والربط الشبكي',
      'المكتب الفني المساحي: AutoCAD المساحي، Autodesk Civil 3D، وحساب الكميات',
      'قراءة اللوحات الإنشائية ولوحات الطرق والمرافق وتوقيعها في الموقع بدون أخطاء',
      'شهادة إتمام تدريب عملي مع دعم فني مستمر للخريجين بعد استلامهم العمل',
    ],
    whatsappInquiryText:
      'مرحباً ناشيونال تكنولوجي، أرغب في معرفة مواعيد وتفاصيل الدورات التدريبية المساحية القادمة في سوهاج.',
    imageUrl: heroSurveyingImg,
  },
  {
    id: 'equipment-sales',
    index: '04',
    title: 'بيع الأجهزة المساحية الأصلية ومعدات المعامل',
    shortSummary:
      'توريد محطات الرصد وأجهزة GNSS وموازين القامة الأصلية من Leica وTopcon وSokkia، إضافة إلى معدات اختبارات التربة والاكسسوارات المساحية.',
    fullDescription:
      'نوفر لشركات المقاولات والمكاتب الهندسية والمهندسين المستقلين أجهزة مساحية أصلية مضمونة المنشأ (جديدة واستيراد بحالة الزيرو مفحوصة بالكامل)، مع حزمة متكاملة من مستلزمات الرفع المساحي وأجهزة معامل ميكانيكا التربة والخرسانة.',
    deliverables: [
      'أجهزة Total Station وGNSS RTK أصلية من Leica وTopcon وSokkia بضمان شامل',
      'موازين قامة أوتوماتيكية وموازين ليزر دوارة وأمتار ليزر رقمية عالية الدقة',
      'إكسسوارات أصلية: حوامل ثلاثية خشبية وألومنيوم، قوام تلسكوبية، عواكس وشواخص كربون',
      'معدات معامل التربة والخرسانة: مناخل قياسية، قوالب بروكتور، مخروط الرمل، ومطارق شميدت',
      'شهادة معايرة مجانية وتدريب تشغيلي كامل عند استلام أي جهاز من مقر الشركة',
    ],
    whatsappInquiryText:
      'مرحباً ناشيونال تكنولوجي، أرغب في الحصول على عرض سعر لشراء أجهزة ومعدات مساحية.',
    imageUrl: totalStationImg,
  },
];

export const PRODUCT_CATEGORIES_META = [
  { id: ProductCategory.All, label: 'جميع المنتجات' },
  { id: ProductCategory.Survey, label: 'الأجهزة المساحية' },
  { id: ProductCategory.Accessories, label: 'اكسسوارات الأجهزة المساحية' },
  { id: ProductCategory.MeasuringLaser, label: 'أجهزة القياس والليزر' },
  { id: ProductCategory.SoilLab, label: 'أجهزة معامل التربة' },
];

const LEVELS_CATEGORY = {
  category: ProductCategory.Survey,
  categoryLabel: 'الأجهزة المساحية',
};

const DEFAULT_PRICE = 'اسأل عن السعر على واتساب';
const DEFAULT_AVAILABILITY = 'اتصل بنا للتأكد من التوافر';
const SPECS_PENDING = [
  { label: 'المواصفات التفصيلية', value: 'اسأل عنها على واتساب وسنرسلها لك' },
];

export const PRODUCTS_DATA = [
  {
    id: 'bosch-level-32',
    name: 'ميزان قامة Bosch',
    arabicType: 'ميزان قامة تكبير 32',
    brand: 'Bosch',
    ...LEVELS_CATEGORY,
    accuracyHighlight: '',
    rangeHighlight: 'تكبير 32',
    priceDisplay: DEFAULT_PRICE,
    availabilityText: DEFAULT_AVAILABILITY,
    featured: true,
    imageUrl: levelBoschImg,
    shortDescription: 'ميزان قامة بتكبير 32 لأعمال الميزانية والمناسيب في المواقع.',
    specs: [{ label: 'التكبير', value: '32 ضعف' }],
  },
  {
    id: 'topcon-level',
    name: 'ميزان قامة Topcon',
    arabicType: 'ميزان قامة',
    brand: 'Topcon',
    ...LEVELS_CATEGORY,
    accuracyHighlight: '',
    rangeHighlight: '',
    priceDisplay: DEFAULT_PRICE,
    availabilityText: DEFAULT_AVAILABILITY,
    featured: true,
    imageUrl: levelTopconImg,
    shortDescription: 'ميزان قامة من Topcon لأعمال الميزانية في المواقع.',
    specs: SPECS_PENDING,
  },
  {
    id: 'sokkia-level',
    name: 'ميزان قامة Sokkia',
    arabicType: 'ميزان قامة',
    brand: 'Sokkia',
    ...LEVELS_CATEGORY,
    accuracyHighlight: '',
    rangeHighlight: '',
    priceDisplay: DEFAULT_PRICE,
    availabilityText: DEFAULT_AVAILABILITY,
    featured: true,
    imageUrl: levelSokkiaImg,
    shortDescription: 'ميزان قامة من Sokkia لأعمال الميزانية في المواقع.',
    specs: SPECS_PENDING,
  },
  {
    id: 'wiseman-level',
    name: 'ميزان قامة Wiseman',
    arabicType: 'ميزان قامة',
    brand: 'Wiseman',
    ...LEVELS_CATEGORY,
    accuracyHighlight: '',
    rangeHighlight: '',
    priceDisplay: DEFAULT_PRICE,
    availabilityText: DEFAULT_AVAILABILITY,
    featured: false,
    imageUrl: levelWisemanImg,
    shortDescription: 'ميزان قامة من Wiseman لأعمال الميزانية في المواقع.',
    specs: SPECS_PENDING,
  },
  {
    id: 'wiseman-al19-32',
    name: 'ميزان قامة AL19 32',
    arabicType: 'ميزان قامة',
    brand: 'Wiseman',
    ...LEVELS_CATEGORY,
    accuracyHighlight: '',
    rangeHighlight: '',
    priceDisplay: DEFAULT_PRICE,
    availabilityText: DEFAULT_AVAILABILITY,
    featured: false,
    imageUrl: levelRedImg,
    shortDescription: 'ميزان قامة موديل AL19 32 لأعمال الميزانية في المواقع.',
    specs: SPECS_PENDING,
  },
];

export const PROJECTS_DATA = [
  {
    id: 'tama-bridge-corridor',
    index: '01',
    title: 'أعمال الرفع والتوقيع المساحي لمحور وكوبري طما العلوي على النيل',
    location: 'طما – البداري، شمال محافظة سوهاج',
    year: '2024',
    scopeMetric: '24 كم طولي مسارات وكباري',
    accuracyMetric: 'دقة ربط شبكي ±2 مم',
    summary:
      'إنشاء شبكة نقاط تحكم أرضية من الدرجة الأولى بأجهزة GNSS الثابتة، وتوقيع محاور الخوازيق والقواعد والأعمدة الخرسانية ومناسيب المطالع والمنازل.',
    imageUrl: heroSurveyingImg,
  },
  {
    id: 'new-sohag-expansion',
    index: '02',
    title: 'الرفع الطبوغرافي وحساب الكميات للتوسعات الجنوبية بمدينة سوهاج الجديدة',
    location: 'مدينة سوهاج الجديدة — الكوامل',
    year: '2025',
    scopeMetric: '620 فداناً خرائط كنتورية',
    accuracyMetric: 'فاصل كنتوري 0.25 متر',
    summary:
      'رفع مساحي شبكي تفصيلي للأراضي الصحراوية المخصصة للإسكان والخدمات، وإعداد نماذج الارتفاعات الرقمية DEM وحساب كميات القطع والردم لشبكات الطرق.',
    imageUrl: heroSurveyingImg,
  },
  {
    id: 'girga-sanitation-network',
    index: '03',
    title: 'الرفع الطولي وتوقيع شبكات انحدار الصرف الصحي بمركز جرجا والبلينا',
    location: 'جرجا والبلينا، جنوب سوهاج',
    year: '2025',
    scopeMetric: '85 كم شبكات انحدار وطرد',
    accuracyMetric: 'ضبط مناسيب بميزان دقيق ±1.5 مم/كم',
    summary:
      'تنفيذ الميزانيات الشبكية والطولية للشوارع القائمة، تسليم مناسيب الفرعات والمطابق للاستشاري، وإعداد لوحات As-Built الرقمية بنظم المعلومات الجغرافية GIS.',
    imageUrl: calibrationLabImg,
  },
  {
    id: 'upper-egypt-fleet-calibration',
    index: '04',
    title: 'معايرة واعتماد أسطول الأجهزة المساحية لشركات مقاولات الطرق بالصعيد',
    location: 'معمل ناشيونال تكنولوجي — سوهاج',
    year: '2025 – 2026',
    scopeMetric: '140 جهاز رصد وميزان قامة',
    accuracyMetric: 'اعتماد استشاري 100% من الفحص الأول',
    summary:
      'عقد صيانة ومعايرة نصف سنوية لمحطات الرصد المتكاملة وأجهزة RTK وموازين الليزر العاملة في مشروعات تطوير الطرق الصحراوية الغربية والشرقية.',
    imageUrl: calibrationLabImg,
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'authentic-hardware',
    index: '01',
    title: 'أجهزة أصلية مضمونة المنشأ 100%',
    description:
      'نلتزم بتوريد الأجهزة المساحية الأصلية من Leica وTopcon وSokkia مرفقة بالضمان الرسمي وشهادة فحص ومعايرة مجانية، بعيداً عن الأجهزة المقلدة أو غير المضمونة.',
    proofMetric: 'ضمان رسمي + معايرة مجانية عند الاستلام',
  },
  {
    id: 'sohag-calibration-lab',
    index: '02',
    title: 'معمل معايرة بصري متخصص في قلب سوهاج',
    description:
      'وفر وقت فريقك وتكلفة شحن الأجهزة للقاهرة؛ معملنا مجهز بجهاز الكوليميتور لإتمام الصيانة والمعايرة الدقيقة وإصدار الشهادات المعتمدة في نفس اليوم.',
    proofMetric: 'تسليم شهادة المعايرة خلال 24 ساعة',
  },
  {
    id: 'field-accuracy',
    index: '03',
    title: 'دقة مساحية مطابقة لاشتراطات كبرى المكاتب الاستشارية',
    description:
      'فرقنا المساحية تجمع بين الخبرة الميدانية في تضاريس الصعيد وإتقان برامج المكتب الفني، مما يضمن تسليم الأعمال المساحية والمستخلصات دون ملاحظات.',
    proofMetric: '+485 مشروعاً مسلماً بنجاح استشاري',
  },
  {
    id: 'continuous-support',
    index: '04',
    title: 'تدريب عملي ودعم فني مباشر بعد البيع',
    description:
      'لا تنتهي علاقتنا ببيع الجهاز؛ نقدم تدريباً ميدانياً لمهندسيك على التشغيل وحل أي استفسار تقني في الموقع مباشرة عبر الهاتف أو واتساب.',
    proofMetric: 'دعم فني فوري طوال أيام الأسبوع',
  },
];

export const TRAINING_COURSES = [
  {
    id: 'track-ts-field',
    code: 'TR-101',
    title: 'دبلومة التوتال ستيشن والتوقيع المساحي الميداني',
    duration: '3 أسابيع · 36 ساعة عملية',
    audience: 'طلاب وخريجو الهندسة المدنية والمساحة والمعاهد الفنية',
    topics: 'الضبط والربط (Orientation & Resection)، الرفع التفصيلي، توقيع القواعد والمحاور، وسحب البيانات',
    scheduleNote: 'تبدأ مجموعة جديدة أول كل شهر بمقر سوهاج',
  },
  {
    id: 'track-gnss-rtk',
    code: 'TR-202',
    title: 'احتراف أجهزة الرصد الفضائي GPS / GNSS (Static & RTK)',
    duration: 'أسبوعان · 24 ساعة ميدانية ومكتبية',
    audience: 'المساحون ومهندسو الطرق وشبكات المرافق وتقسيم الأراضي',
    topics: 'إعداد Base & Rover، الربط على شبكات CORS، معالجة الأرصاد الثابتة، ونظم الإحداثيات المصرية ETM/UTM',
    scheduleNote: 'مجموعات صباحية ومسائية بأعداد محدودة (8 متدربين)',
  },
  {
    id: 'track-civil3d-office',
    code: 'TR-303',
    title: 'المكتب الفني المساحي وحساب الكميات ببرنامج Civil 3D & GIS',
    duration: '4 أسابيع · 40 ساعة تطبيقية',
    audience: 'مهندسو المكتب الفني وحاسبو الكميات وأخصائيو الخرائط',
    topics: 'بناء الأسطح الكنتورية، تصميم القطاعات الطولية والعرضية للطرق، حساب كميات الحفر والردم، وإخراج المستخلصات',
    scheduleNote: 'تطبيق عملي على بيانات مشاريع فعلية في سوهاج الجديدة',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 'test-1',
    name: 'م. أحمد عبد الرحمن الكيلاني',
    role: 'مدير التنفيذ المساحي',
    organization: 'شركة الصعيد للمقاولات والإنشاءات — سوهاج',
    statement:
      'كنا نخسر ثلاثة أيام عمل في كل مرة نرسل فيها أجهزة التوتال ستيشن للمعايرة خارج المحافظة. منذ تعاملنا مع معمل ناشيونال تكنولوجي في سوهاج، نستلم الأجهزة مضبوطة بشهادات معايرة يعتمدها الاستشاري في نفس اليوم.',
  },
  {
    id: 'test-2',
    name: 'م. محمود خلف الله نصار',
    role: 'استشاري مساحة وطرق',
    organization: 'المكتب الهندسي للتخطيط والبنية التحتية — أسيوط وسوهاج',
    statement:
      'أسندنا إليهم أعمال الرفع الطبوغرافي وحساب كميات التسوية لموقع بمساحة 180 فداناً بمدينة سوهاج الجديدة؛ دقة الشبكة الأرضية ومطابقة اللوحات الكنتورية للطبيعة وفرت علينا فروق كميات كبيرة عند التنفيذ.',
  },
  {
    id: 'test-3',
    name: 'م. عمر حسام الدين الشريف',
    role: 'مهندس مساحة أول',
    organization: 'مشروعات شبكات المياه والصرف الصحي بجرجا',
    statement:
      'اشترينا طقم Sokkia iM-105 وجهاز ميزان قامة من ناشيونال تكنولوجي، وكان الفرق الحقيقي في أمانة الفحص الفني وتدريب طاقم الموقع عملياً على كل تفاصيل البرنامج قبل بدء المشروع.',
  },
];

export const ARTICLES_DATA = [
  {
    id: 'choose-total-station-guide',
    category: 'أجهزة مساحية',
    title: 'دليلك العملي لاختيار محطة الرصد المتكاملة (Total Station) المناسبة لمشروعك',
    publishDate: '12 أكتوبر 2026',
    readTime: '5 دقائق قراءة',
    author: 'المكتب الفني — ناشيونال تكنولوجي',
    excerpt:
      'هل تحتاج دقة زاوية 1 ثانية أم 5 ثوانٍ؟ وما الفارق الفعلي بين مدى الرصد بدون عاكس في المواقع الإنشائية ومشاريع الطرق؟ مقارنة هندسية واضحة قبل الشراء.',
    imageUrl: totalStationImg,
    sections: [
      {
        heading: 'أولاً: تحديد الدقة الزاوية المطلوبة حسب طبيعة المشروع',
        paragraphs: [
          'يقع كثير من المهندسين وشركات المقاولات في حيرة بين شراء جهاز بدقة 1 ثانية أو 2 ثانية أو 5 ثوانٍ. القاعدة الهندسية العملية تعتمد على التفاوت المسموح به في المشروع؛ ففي مشروعات المنشآت المعدنية، الكباري، تركيب الماكينات الصناعية، وشبكات الثوابت الرئيسية يفضل استخدام أجهزة بدقة 1" أو 2" مثل Leica TS07 أو Topcon GM-52.',
          'أما في أعمال الإنشاءات الخرسانية السكنية، الرفع التفصيلي، تقسيم الأراضي، وأعمال الطرق الاعتيادية، فإن دقة 5 ثوانٍ مثل Sokkia iM-105 تحقق الكفاءة الكاملة بتكلفة اقتصادية متوازنة.',
        ],
      },
      {
        heading: 'ثانياً: مدى الرصد بدون عاكس (Reflectorless EDM) ومعيار الحماية',
        paragraphs: [
          'عند العمل في رفع واجهات المباني القائمة، المحاجر، أو المواقع التي يصعب وصول المساعد حامل العاكس إليها، تبرز أهمية وحدة قياس المسافات بالليزر بدون عاكس. احرص على فحص تركيز نقطة الليزر ودقتها عند المسافات البعيدة وليس مجرد الرقم الأقصى في الكتالوج.',
          'كذلك في أجواء صعيد مصر الصحراوية والمواقع المفتوحة، تأكد من أن الجهاز يحمل معيار حماية لا يقل عن IP66 لضمان عدم تسرب الغبار الدقيق إلى المحاور البصرية والحساسات الداخلية.',
        ],
      },
    ],
    keyTakeaways: [
      'اختر دقة 1"–2" للكباري والمنشآت المعدنية، و5" للمباني والطرق العامة.',
      'تأكد من وجود معيار حماية IP66 لمقاومة الأتربة والحرارة العالية في مواقع الصعيد.',
      'افحص شهادة المعايرة الحديثة وتطابق الرقم التسلسلي قبل استلام أي جهاز مستعمل أو جديد.',
    ],
  },
  {
    id: 'when-to-calibrate-instruments',
    category: 'معايرة وصيانة',
    title: 'متى تحتاج إلى معايرة ميزان القامة والتوتال ستيشن؟ وكيف تقرأ شهادة المعايرة',
    publishDate: '28 سبتمبر 2026',
    readTime: '4 دقائق قراءة',
    author: 'معمل المعايرة البصري — سوهاج',
    excerpt:
      'انحراف بسيط بمقدار ملليمترين في خط النظر يتضاعف عبر الكيلومترات ليسبب أخطاء جسيمة في مناسيب الصرف والخرسانة. تعرف على علامات احتياج جهازك للمعايرة.',
    imageUrl: calibrationLabImg,
    sections: [
      {
        heading: 'الحالات الخمس التي تستوجب المعايرة الفورية للجهاز المساحي',
        paragraphs: [
          'حتى أكثر الأجهزة المساحية متانة تتأثر بالاهتزازات المستمرة أثناء النقل في سيارات الموقع، التغيرات الحرارية بين الصباح والظهيرة، أو تعرض الحامل الثلاثي لصدمة عابرة. لذلك تشترط المكاتب الاستشارية إجراء معايرة دورية كل 6 أشهر بحد أقصى.',
          'إضافة للموعد الدوري، يجب فحص الجهاز فوراً في حال سقوطه، أو ملاحظة فرق بين رصد الوجه الأول والوجه الثاني (Face I & Face II) في التوتال ستيشن، أو ظهور خطأ قفل غير مبرر في الميزانية الشبكية.',
        ],
      },
      {
        heading: 'اختبار الوتدين (Two-Peg Test) وفحص الكوليميتور المعملي',
        paragraphs: [
          'يمكن للمهندس في الموقع إجراء اختبار الوتدين السريع لميزان القامة للتأكد المبدئي من أفقية خط النظر، لكن الضبط الدقيق للكومبنسيتر والمحاور الأفقية والرأسية ووحدة قياس المسافات EDM يتطلب جهاز Multi-Collimator بصري قياسي داخل معمل معزول الاهتزاز.',
        ],
      },
    ],
    keyTakeaways: [
      'المعايرة الدورية كل 6 أشهر تحمي مشروعك من رفض الأعمال عند الاستلام الاستشاري.',
      'الرصد المتبادل (متوسط الوجهين الأيسر والأيمن) يكشف أخطاء التعامد الزاوي في التوتال ستيشن.',
      'احتفظ دائماً بنسخة ورقية ورقمية من شهادة المعايرة السارية داخل حقيبة الجهاز في الموقع.',
    ],
  },
  {
    id: 'static-vs-rtk-gnss-surveying',
    category: 'أجهزة مساحية',
    title: 'الفرق الجوهري بين الرصد الثابت (Static) والرصد اللحظي (RTK GNSS) في المشروعات الكبرى',
    publishDate: '14 سبتمبر 2026',
    readTime: '6 دقائق قراءة',
    author: 'قسم الجيوديسيا ونظم الرصد الفضائي',
    excerpt:
      'متى نعتمد على الرصد اللحظي RTK لرفع مئات النقاط يومياً، ومتى يصبح الرصد الثابت Static مع المعالجة المكتبية شرطاً إلزامياً لإنشاء الثوابت الأرضية؟',
    imageUrl: gnssRtkImg,
    sections: [
      {
        heading: 'الرصد الثابت (Static GNSS): العمود الفقري لشبكة الثوابت الرئيسية',
        paragraphs: [
          'في بداية أي مشروع طريق أو مدينة جديدة يمتد لعدة كيلومترات، نحتاج إلى نقاط مرجعية فائقة الدقة (بحدود 3 مم أفقياً). هنا يتم تثبيت وحدتين أو أكثر من مستقبلات GNSS فوق النقاط لفترات زمنية تتراوح من 45 دقيقة إلى عدة ساعات حسب طول خط القاعدة، ثم تعالج الأرصاد مكتبياً لضبط الشبكة.',
        ],
      },
      {
        heading: 'الرصد الحركي اللحظي (RTK): السرعة والإنتاجية في الرفع والتوقيع',
        paragraphs: [
          'بمجرد تثبيت النقاط المرجعية، يأتي دور منظومة RTK (Base & Rover أو الاتصال بشبكة المحطات الدائمة CORS)، حيث يرسل جهاز القاعدة التصحيحات لحظياً عبر الراديو UHF أو شريحة البيانات إلى الروفر المتحرك، مما يمنح إحداثيات فورية بدقة 1 إلى 2 سم، ويمكّن المساح من رفع أو توقيع أكثر من 800 نقطة في اليوم الواحد.',
        ],
      },
    ],
    keyTakeaways: [
      'استخدم الرصد الثابت Static لتأسيس وضبط نقاط التحكم الرئيسية (Control Points) للمشروع.',
      'استخدم RTK لأعمال الرفع الطبوغرافي الواسع، توقيع مسارات المرافق، وتقسيم الأراضي.',
      'تحقق دائماً من حالة الحل (Fixed Solution) وقيم PDOP وعدد الأقمار المشتركة قبل تسجيل النقطة.',
    ],
  },
  {
    id: 'earthwork-quantities-accuracy',
    category: 'مساحة طرق وكميات',
    title: 'خطوات حساب كميات الحفر والردم بدقة عالية وتجنب الفروق المساحية في المستخلصات',
    publishDate: '29 أغسطس 2026',
    readTime: '5 دقائق قراءة',
    author: 'فريق المكتب الفني المساحي',
    excerpt:
      'أخطاء بسيطة في رفع منسوب الأرض الطبيعية أو إغفال خطوط الكسر الطبوغرافية قد تكلف المقاول أو المالك آلاف الأمتار المكعبة. إليك منهجية الضبط الصحيحة.',
    imageUrl: heroSurveyingImg,
    sections: [
      {
        heading: 'أهمية محضر استلام الأرض الطبيعية (NGL) وخطوط تغير الميول',
        paragraphs: [
          'حجر الزاوية في أي حساب كميات عادل هو الرفع المشترك لمنسوب الأرض الطبيعية (Natural Ground Level) قبل دخول أي معدة حفر للموقع، بحضور ممثل المالك والاستشاري والمقاول والتوقيع على محضر الإحداثيات والمناسيب.',
          'لا تكتفِ بالرفع الشبكي المنتظم (مثلاً كل 10×10 متر) في الأراضي ذات التضاريس المتغيرة؛ بل يجب رصد خطوط الكسر (Breaklines) عند حواف الميول، بطون الأودية، وأعلى التباب لتمثيل السطح الحقيقي في برنامج Civil 3D.',
        ],
      },
      {
        heading: 'المقارنة بين طريقة المتوسطات للقطاعات وطريقة الأسطح المثلثية TIN',
        paragraphs: [
          'في مشاريع الطرق والترع الممتدة طولياً يفضل الاستشاريون طريقة القطاعات العرضية (Cross-Sections Average End Area) لسهولة مراجعتها، بينما في التسويات المساحية للمواقع المفتوحة تمنح طريقة المقارنة الحجمية بين سطحي TIN أعلى دقة رياضية.',
        ],
      },
    ],
    keyTakeaways: [
      'لا تبدأ أي أعمال حفر قبل اعتماد محضر ومناسيب الأرض الطبيعية NGL رسمياً.',
      'رصد خطوط تغير الميول (Breaklines) يمنع تشوه مثلثات السطح TIN في برنامج Civil 3D.',
      'راجع استبعاد النقاط الشاذة (Outliers) أو قراءات الشاخص غير المضبوطة قبل استخراج جدول الكميات.',
    ],
  },
  {
    id: 'soil-compaction-testing-essentials',
    category: 'اختبارات التربة',
    title: 'أهم الاختبارات المعملية والموقعية للتربة قبل التأسيس ومعدات القياس الأساسية',
    publishDate: '11 أغسطس 2026',
    readTime: '5 دقائق قراءة',
    author: 'قسم تجهيزات المعامل الهندسية',
    excerpt:
      'تتكامل الأعمال المساحية لضبط المناسيب مع اختبارات ميكانيكا التربة لضمان كفاءة طبقات الإحلال والردم. تعرف على الاختبارات القياسية ومعداتها.',
    imageUrl: soilTestingLabImg,
    sections: [
      {
        heading: 'التكامل بين استلام منسوب الطبقة مساحياً واختبار نسبة الدمك',
        paragraphs: [
          'في تنفيذ طبقات الإحلال أسفل الأساسات أو طبقات الأساس في الطرق، يسير الفحص في مسارين متلازمين: فحص مساحي بميزان القامة أو الليزر للتأكد من سمك الطبقة المفرودة (عادة 25 سم) واستوائيتها، وفحص معملي وموقعي للتأكد من وصول التربة لنسبة الدمك المطلوبة (95% أو 98%).',
        ],
      },
      {
        heading: 'المعدات الأساسية في كل معمل موقع للطرق والإنشاءات',
        paragraphs: [
          'يبدأ العمل بتجربة المناخل القياسية لتحديد التدرج الحبيبي وتصنيف التربة، يليها اختبار بروكتور المعدل في المعمل لتحديد أقصى كثافة جافة ونسبة الرطوبة المثلى (OMC)، ثم النزول للموقع بجهاز مخروط الرمل (Sand Cone) وميزان حساس وفرن تجفيف للتحقق الفعلي من كل طبقة.',
        ],
      },
    ],
    keyTakeaways: [
      'معايرة الرمل القياسي وحجم مخروط الرمل دورياً ضرورية لصحة نتائج الكثافة الحقلية.',
      'التزم بسمك طبقات الردم المحدد هندسياً حتى تصل طاقة الهراس لكامل عمق الطبقة.',
      'نوفر في ناشيونال تكنولوجي أطقم اختبارات التربة والخرسانة المطابقة للمواصفات القياسية ASTM.',
    ],
  },
];

export const RENTALS_DATA = [
  {
    id: 'rent-total-station',
    name: 'توتال ستيشن (مثال)',
    type: 'محطة رصد متكاملة',
    highlight: 'دقة زاوية 5 ثوانٍ · مدى بدون عاكس',
    rateDisplay: 'اطلب السعر',
    includes: ['حامل ثلاثي', 'عاكس وشاخص', 'بطاريتان وشاحن'],
    imageUrl: totalStationImg,
  },
  {
    id: 'rent-gnss',
    name: 'طقم GNSS RTK (مثال)',
    type: 'Base و Rover',
    highlight: 'دقة سنتيمترية لحظية',
    rateDisplay: 'اطلب السعر',
    includes: ['وحدة تحكم ميدانية', 'شاخص وحامل', 'إعداد الشبكة'],
    imageUrl: gnssRtkImg,
  },
  {
    id: 'rent-level',
    name: 'ميزان قامة أوتوماتيكي (مثال)',
    type: 'ميزان قامة',
    highlight: 'تكبير 24X',
    rateDisplay: 'اطلب السعر',
    includes: ['حامل ثلاثي', 'قامة تلسكوبية'],
    imageUrl: opticalLaserLevelImg,
  },
  {
    id: 'rent-laser',
    name: 'ميزان ليزر دوار (مثال)',
    type: 'ميزان ليزر',
    highlight: 'تسوية الأرضيات والمناسيب',
    rateDisplay: 'اطلب السعر',
    includes: ['مستقبل ليزر', 'حامل وقامة'],
    imageUrl: opticalLaserLevelImg,
  },
];

export const RENTAL_TERMS = [
  { id: 'duration', title: 'المدة', text: 'باليوم أو الأسبوع أو الشهر (اكتب مدتكم الفعلية).' },
  { id: 'deposit', title: 'التأمين', text: 'اكتب شروط التأمين أو العربون إن وجدت.' },
  { id: 'support', title: 'الدعم', text: 'اكتب هل يوجد مساح أو تدريب مع الجهاز.' },
];
 