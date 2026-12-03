import { ArrowLeft, Check } from 'lucide-react';
import { PageRoute } from '../constants.js';
import { PageHero } from '../components/PageHero.jsx';
import { ResilientImage, WhatsAppIcon } from '../components/SurveyingMotifs.jsx';
import {
  buildWhatsAppUrl,
  SERVICES_DATA,
  TRAINING_COURSES,
} from '../data/siteData.js';

const CALIBRATION_STEPS = [
  {
    step: '01',
    title: 'الاستلام والفحص الميكانيكي الأولي',
    detail:
      'فحص المسامير الأفقية والرأسية، التريبرك، فقاعات التسوية، العدسات، وحالة البطارية والشاحن وتسجيل الرقم التسلسلي للجهاز.',
  },
  {
    step: '02',
    title: 'الاختبار البصري على جهاز Multi-Collimator',
    detail:
      'قياس خطأ التعامد الزاوي الأفقي والرأسي، اختبار الكومبنسيتر، وفحص دقة وحدة قياس المسافات الإلكترونية EDM والليزر.',
  },
  {
    step: '03',
    title: 'الضبط الدقيق وتحديث البرمجيات',
    detail:
      'إعادة معايرة المحاور البصرية والإلكترونية للمعدلات القياسية المصنعية مع تنظيف العدسات الداخلية إذا لزم الأمر.',
  },
  {
    step: '04',
    title: 'إصدار شهادة المعايرة المعتمدة',
    detail:
      'تسليم الجهاز مرفقاً بشهادة معايرة رسمية مختومة وملصق صلاحية الفحص المعتمد لتقديمه للمكاتب الاستشارية بالموقع.',
  },
];

export function ServicesPage({ onNavigate }) {
  return (
    <div className="bg-slate-50 text-slate-900">
      <PageHero
        eyebrow={
          <>
            <span className="text-survey-orange-bright font-bold">خدماتنا الهندسية</span>
            <span aria-hidden="true">·</span>
            <span>سوهاج وجميع محافظات الصعيد</span>
          </>
        }
        title="منظومة خدمات مساحية وهندسية متكاملة من الموقع إلى المكتب الفني"
        description="نضع خبرات مهندسينا ومعمل المعايرة البصري وأحدث أجهزة الرصد في خدمة شركات المقاولات، المكاتب الاستشارية، والمهندسين في صعيد مصر."
      />

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {SERVICES_DATA.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-5 ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                } min-h-72 bg-slate-100`}
              >
                <ResilientImage
                  src={service.imageUrl}
                  alt={service.title}
                  containerClassName="w-full h-full min-h-72"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`lg:col-span-7 ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                } p-7 sm:p-10 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-survey-orange tabular-nums">
                      القسم {service.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>ناشيونال تكنولوجي — سوهاج</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-navy-900">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <div className="pt-2">
                    <h3 className="text-xs font-bold text-navy-900 mb-3">
                      نطاق العمل والمخرجات التنفيذية:
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-survey-orange shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(service.whatsappInquiryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>اطلب الخدمة عبر واتساب</span>
                  </a>

                  {service.id === 'equipment-sales' ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(PageRoute.Products)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>تصفح كتالوج الأجهزة</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate(PageRoute.Contact)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>طلب عرض سعر رسمي</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-bold text-survey-orange">معمل المعايرة البصري بسوهاج</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900">
              منهجية معايرة وضبط الأجهزة المساحية في 4 مراحل قياسية
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CALIBRATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <span className="inline-block text-sm font-mono font-bold text-survey-orange tabular-nums">
                  {item.step}.
                </span>
                <h3 className="text-lg font-bold font-heading text-navy-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold text-survey-orange">أكاديمية التدريب المساحي العملي</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900">
              المسارات التدريبية المتاحة للمهندسين والمساحين
            </h2>
          </div>
          <a
            href={buildWhatsAppUrl(
              'مرحباً ناشيونال تكنولوجي، أرغب في الحجز والاستفسار عن رسوم ومواعيد الدورات التدريبية المساحية.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 text-survey-orange-bright shrink-0" />
            <span>احجز مقعدك التدريبي عبر واتساب</span>
          </a>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-200">
          {TRAINING_COURSES.map((course) => (
            <div
              key={course.id}
              className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-bold text-survey-orange tabular-nums">
                    {course.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{course.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{course.scheduleNote}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-heading text-navy-900">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{course.topics}</p>
                <p className="text-xs text-slate-500">الفئة المستهدفة: {course.audience}</p>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <a
                  href={buildWhatsAppUrl(
                    `مرحباً ناشيونال تكنولوجي، أرغب في التسجيل والاستفسار عن دورة: ${course.title} (${course.code})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 hover:border-survey-orange hover:text-survey-orange text-navy-900 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>سجل في هذه الدورة عبر واتساب</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}