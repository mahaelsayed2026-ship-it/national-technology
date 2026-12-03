import { useState } from 'react';
import { Crosshair, Satellite, Telescope, ScanLine, Plus, Minus } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData.js';
import { PageHero } from '../components/PageHero.jsx';
import { WhatsAppIcon } from '../components/SurveyingMotifs.jsx';
import { useMaintenanceRecords } from '../lib/maintenance.js';

const SERVICES = [
  {
    id: 'total',
    icon: Crosshair,
    title: 'صيانة التوتال ستيشن',
    text: 'فحص شامل، معايرة، وضبط زوايا ومسافات لضمان أدق النتائج.',
  },
  {
    id: 'gnss',
    icon: Satellite,
    title: 'صيانة أجهزة GPS (GNSS)',
    text: 'حل مشاكل الإشارات، التحديثات، وصيانة الأجهزة بدقة تامة.',
  },
  {
    id: 'level',
    icon: Telescope,
    title: 'صيانة موازين القامة',
    text: 'بكل إكسسواراتها: فحص العدسات والتسوية لضمان أعلى كفاءة في الموقع.',
  },
  {
    id: 'laser',
    icon: ScanLine,
    title: 'صيانة موازين الليزر',
    text: 'بمختلف الخطوط: إصلاح وضبط خطوط الليزر (الحمراء والخضراء) بكفاءة عالية.',
  },
];

const CHECKS = [
  'دقة قياس الزوايا الأفقية والرأسية',
  'المعوّض الذاتي والفقاعات',
  'قياس المسافات بالعاكس وبدون عاكس',
  'التسامت (Plummet) الضوئي أو الليزري',
  'العدسات والتسوية في موازين القامة',
  'خطوط الليزر الحمراء والخضراء وضبطها',
  'حالة البطاريات والشواحن والملحقات',
];

const STEPS = [
  { id: 1, title: 'الاستلام والفحص', text: 'نسجّل حالة الجهاز ورقمه التسلسلي.' },
  { id: 2, title: 'الاختبار', text: 'نقيس الدقة ونحدد الأعطال.' },
  { id: 3, title: 'الضبط والإصلاح', text: 'نضبط الجهاز ونصلح ما يلزم بعد موافقتك.' },
  { id: 4, title: 'التسليم', text: 'تستلم جهازك مع ملخص لما تم فحصه.' },
];

const FAQS = [
  {
    q: 'كل كم أحتاج معايرة جهاز المساحة؟',
    a: 'يُنصح بالفحص الدوري، وبعد أي سقوط أو صدمة أو نقل طويل، وقبل المشروعات التي تحتاج دقة عالية.',
  },
  {
    q: 'ما علامات أن الجهاز يحتاج معايرة؟',
    a: 'اختلاف القراءات عند إعادة القياس، وعدم إغلاق المضلعات، وفروق بين الوجهين، أو رسائل خطأ في المعوّض.',
  },
  {
    q: 'هل تسلّمون ملخصًا بعد المعايرة؟',
    a: 'نسلّمك الجهاز مع ملخص بما تم فحصه ونتائجه.',
  },
  {
    q: 'هل تصلحون كل الماركات؟',
    a: 'أرسل لنا ماركة الجهاز وموديله عبر واتساب ونؤكد لك إن كان بإمكاننا فحصه.',
  },
];

const FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'survey', label: 'أجهزة مساحية' },
  { id: 'measuring', label: 'أجهزة القياس والليزر' },
];

const CATEGORY_LABELS = {
  survey: 'أجهزة مساحية',
  measuring: 'أجهزة القياس والليزر',
};

const SERVICE_BADGE = {
  'معايرة': 'bg-survey-orange',
  'صيانة': 'bg-navy-900',
  'إصلاح': 'bg-emerald-700',
};

function formatMonth(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' });
}

function ServiceBadge({ type, className = '' }) {
  if (!type) return null;
  return (
    <span
      className={`text-xs font-extrabold text-white px-3 py-1 rounded-full ${
        SERVICE_BADGE[type] ?? 'bg-navy-900'
      } ${className}`}
    >
      {type}
    </span>
  );
}

// الصورة اختيارية: من غير صورة الكارت بياخد خط أكبر ومسافات أوسع
function RecordCard({ record }) {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const images = record.imageUrls;
  const hasImage = images.length > 0 && !failed;
  const date = formatMonth(record.serviceDate);

  return (
    <article className="bg-white rounded-2xl border border-slate-200 border-t-[3px] border-t-survey-orange overflow-hidden flex flex-col">
      {hasImage && (
        <div className="relative aspect-[4/3] bg-slate-100">
          <img
            src={images[active]}
            alt={record.name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <ServiceBadge type={record.serviceType} className="absolute top-3 right-3" />
          {images.length > 1 && (
            <div className="absolute bottom-3 left-3 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`صورة ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`w-2.5 h-2.5 rounded-full border border-white ${
                    i === active ? 'bg-white' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className={`flex flex-col flex-1 ${hasImage ? 'p-5' : 'p-7 sm:p-8'}`}>
        {!hasImage && (
          <div className="mb-3">
            <ServiceBadge type={record.serviceType} />
          </div>
        )}
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <span>{CATEGORY_LABELS[record.category] ?? ''}</span>
          {date && (
            <>
              <span>·</span>
              <span>{date}</span>
            </>
          )}
        </div>
        <h3
          className={`mt-2 font-extrabold font-heading text-navy-900 leading-relaxed ${
            hasImage ? 'text-lg' : 'text-2xl'
          }`}
        >
          {record.name}
        </h3>
        {record.description && (
          <p className={`mt-1 text-slate-600 leading-loose ${hasImage ? 'text-sm' : 'text-base sm:text-lg'}`}>
            {record.description}
          </p>
        )}
        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-slate-100 text-sm font-bold text-navy-900 flex items-center gap-2">
            <span className="text-survey-orange">✓</span>
            <span>تم التسليم بعد الفحص</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 text-right px-5 py-4"
      >
        <span className="font-bold text-navy-900">{item.q}</span>
        {open ? (
          <Minus className="w-5 h-5 text-survey-orange shrink-0" />
        ) : (
          <Plus className="w-5 h-5 text-survey-orange shrink-0" />
        )}
      </button>
      {open && <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 leading-loose">{item.a}</p>}
    </div>
  );
}

export function MaintenancePage() {
  const { records } = useMaintenanceRecords();
  const [filter, setFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  const visible = filter === 'all' ? records : records.filter((r) => r.category === filter);

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow={<span className="text-survey-orange-bright font-bold">الصيانة والمعايرة</span>}
        title="صيانة ومعايرة أجهزتك المساحية في سوهاج"
        description="نفحص أجهزتك ونضبطها حتى تعود لدقتها الأصلية، دون السفر بها خارج المحافظة."
      />

      {/* ---------- الخدمات ---------- */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-survey-orange font-extrabold text-sm">خدماتنا</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold font-heading text-navy-900">
              خدمات المعايرة والصيانة
            </h2>
            <p className="mt-2 text-slate-600">
              نغطي الأجهزة المساحية الأكثر استخدامًا في المواقع، من الفحص حتى التسليم.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('مرحباً ناشيونال تكنولوجي، أرغب في صيانة ومعايرة جهاز مساحي.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>اطلب خدمة الصيانة عبر واتساب</span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-slate-200 border-t-[3px] border-t-survey-orange p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-survey-orange" />
                </div>
                <h3 className="text-lg font-bold font-heading text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-loose">{s.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
            <h3 className="text-xl font-extrabold font-heading text-navy-900 mb-4">ماذا نفحص؟</h3>
            <ul className="space-y-2.5">
              {CHECKS.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm sm:text-base text-navy-900"
                >
                  <span className="text-survey-orange font-black leading-7">✓</span>
                  <span className="leading-7">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
            <h3 className="text-xl font-extrabold font-heading text-navy-900 mb-4">خطوات الخدمة</h3>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STEPS.map((s) => (
                <li key={s.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-1.5">
                  <span className="inline-flex w-7 h-7 items-center justify-center rounded-lg bg-survey-orange text-white text-sm font-extrabold">
                    {s.id}
                  </span>
                  <h4 className="font-bold font-heading text-navy-900">{s.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- سجل الأعمال (من الأدمن) ---------- */}
      {records.length > 0 && (
        <section className="pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-survey-orange font-extrabold text-sm">سجل أعمالنا</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold font-heading text-navy-900">
            من أعمال الصيانة والمعايرة الأخيرة
          </h2>
          <p className="mt-2 text-slate-600">
            نماذج من الأجهزة التي تم فحصها وضبطها في معملنا بسوهاج.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-5 py-2 rounded-full border text-sm font-bold transition-colors ${
                  filter === f.id
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-navy-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((r) => (
              <RecordCard key={r.id} record={r} />
            ))}
          </div>
          {visible.length === 0 && (
            <p className="mt-8 text-center text-slate-500">لا توجد أعمال في هذا القسم بعد.</p>
          )}
        </section>
      )}

      {/* ---------- أسئلة شائعة ---------- */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-survey-orange font-extrabold text-sm">أسئلة شائعة</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold font-heading text-navy-900">
            أسئلة يسألها عملاؤنا
          </h2>
          <div className="mt-7 space-y-3">
            {FAQS.map((f, i) => (
              <FaqItem
                key={f.q}
                item={f}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}