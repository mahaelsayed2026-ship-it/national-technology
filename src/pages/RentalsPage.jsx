import { useState } from 'react';
import { CalendarClock } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData.js';
import { useRentals } from '../lib/rentals.js';
import { PageHero } from '../components/PageHero.jsx';
import { WhatsAppIcon } from '../components/SurveyingMotifs.jsx';

// شريط معلومات ثابت. عدّل النصوص هنا لما تتأكد من شروطكم الفعلية (تأمين، مساح، إلخ)
const RENTAL_NOTES = [
  { id: 1, title: 'المدة', text: 'إيجار يومي أو شهري حسب مدة مشروعك.' },
  { id: 2, title: 'الأسعار', text: 'نؤكد لك السعر والتوفر عبر واتساب.' },
  { id: 3, title: 'الاستلام', text: 'الاستلام والتسليم من سوهاج.' },
];

// الصورة اختيارية: لو مفيش صورة أو فشل تحميلها، لا يظهر أي مكان لها
function RentalImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-100 overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function RentalsPage() {
  const { rentals, loading, error } = useRentals();

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow={<span className="text-survey-orange-bright font-bold">أجهزة للإيجار</span>}
        title="استأجر جهازك المساحي لمدة مشروعك"
        description="أجهزة جاهزة ومعايرة للتسليم. اطلب السعر والموعد عبر واتساب."
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {RENTAL_NOTES.map((t) => (
            <div key={t.id}>
              <h2 className="text-sm font-bold text-navy-900">{t.title}</h2>
              <p className="text-sm text-slate-600">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <p className="text-center text-slate-500 py-16">جاري تحميل الأجهزة...</p>
        ) : error ? (
          <p className="text-center text-red-600 py-16">
            تعذر تحميل الأجهزة حالياً، حاول مرة أخرى بعد قليل.
          </p>
        ) : rentals.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-4">
            <h2 className="text-xl font-bold font-heading text-navy-900">
              لا توجد أجهزة معروضة للإيجار حالياً
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              تواصل معنا على واتساب لمعرفة الأجهزة المتاحة للإيجار وأسعارها.
            </p>
            <a
              href={buildWhatsAppUrl('مرحباً ناشيونال تكنولوجي، أرغب في الاستفسار عن الأجهزة المتاحة للإيجار.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-survey-orange text-white text-sm font-bold whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>اسأل عن الإيجار عبر واتساب</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {rentals.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 border-t-[3px] border-t-survey-orange overflow-hidden flex flex-col"
              >
                <RentalImage src={item.imageUrl} alt={item.name} />
                <div className="p-6 flex-1 flex flex-col gap-3">
                  {item.type && (
                    <span className="text-xs font-medium text-survey-orange">{item.type}</span>
                  )}
                  <h2 className="text-lg font-bold font-heading text-navy-900">{item.name}</h2>
                  {item.highlight && (
                    <p className="text-sm text-slate-600 leading-loose">{item.highlight}</p>
                  )}
                  {item.includes.length > 0 && (
                    <ul className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                      {item.includes.map((inc) => (
                        <li key={inc}>• {inc}</li>
                      ))}
                    </ul>
                  )}
                  {item.rateDisplay && (
                    <p className="mt-auto pt-2 inline-flex items-center gap-2 text-sm font-bold text-navy-900">
                      <CalendarClock className="w-4 h-4 text-survey-orange shrink-0" />
                      <span>{item.rateDisplay}</span>
                    </p>
                  )}
                </div>
                <div className="px-6 pb-6">
                  <a
                    href={buildWhatsAppUrl(
                      `مرحباً ناشيونال تكنولوجي، أرغب في الاستفسار عن إيجار: ${item.name}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-sm font-bold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>اسأل عن الإيجار</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}