import {
  COMPANY_INFO,
  SITE_IMAGES,
  STATS_DATA,
  WHY_CHOOSE_US,
} from '../data/siteData.js';
import { AnimatedCounter } from '../components/AnimatedCounter.jsx';
import { PageHero } from '../components/PageHero.jsx';
import { ResilientImage } from '../components/SurveyingMotifs.jsx';

export function AboutPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <PageHero
        eyebrow={
          <>
            <span className="text-survey-orange-bright font-bold">عن ناشيونال تكنولوجي</span>
            <span aria-hidden="true">·</span>
            <span>تأسست لخدمة النهضة العمرانية والهندسية في صعيد مصر</span>
          </>
        }
        title="بيت الخبرة المساحية وتجهيزات الرصد الدقيق في محافظة سوهاج"
        description="منذ انطلاقنا في مدينة سوهاج، وضعنا هدفاً واضحاً: تمكين شركات المقاولات والمكاتب الاستشارية والمهندسين في الصعيد من الوصول لأدق الأعمال المساحية والأجهزة الأصلية ومعامل المعايرة المعتمدة دون عناء."
      />

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold text-survey-orange">رؤيتنا ورسالتنا الهندسية</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900 leading-tight">
              ندمج الخبرة الميدانية بالتكنولوجيا البصرية والفضائية الحديثة
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              تعد <strong className="text-navy-900">ناشيونال تكنولوجي (National Technology)</strong>{' '}
              إحدى الشركات الهندسية الرائدة في صعيد مصر ومقرها الرئيسي مدينة سوهاج. تخصصنا في سد
              الفجوة التقنية في محافظات الصعيد عبر توفير أربعة قطاعات متكاملة: تنفيذ المشروعات
              المساحية ونظم المعلومات الجغرافية GIS، صيانة ومعايرة الأجهزة المساحية، التدريب الهندسي
              التطبيقي، وتوريد المعدات الأصلية ومعدات اختبارات التربة.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              نفخر بامتلاك معمل بصري مجهز للمعايرة الدقيقة وفريق من المهندسين والمساحين الذين شاركوا
              في عشرات مشروعات الطرق، الكباري النيلية، شبكات الصرف الصحي ضمن المبادرات القومية،
              والتوسعات العمرانية بالمدن الجديدة.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span>المقر: {COMPANY_INFO.city}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums" dir="ltr">
                {COMPANY_INFO.coordinatesDms}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <ResilientImage
                src={SITE_IMAGES.calibrationLab}
                alt="معمل الصيانة والمعايرة البصرية في شركة ناشيونال تكنولوجي بسوهاج"
                containerClassName="aspect-[16/10] w-full"
                className="w-full h-full object-cover"
              />
              <div className="p-5 bg-white border-t border-slate-100 flex items-center justify-between gap-4 text-xs">
                <span className="font-bold text-navy-900">
                  معمل المعايرة البصري وضبط أجهزة الرصد — مقر سوهاج
                </span>
                <span className="font-mono text-survey-orange font-semibold" dir="ltr">
                  MULTI-COLLIMATOR LAB
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-x-reverse lg:divide-slate-200">
            {STATS_DATA.map((stat) => (
              <div key={stat.id} className="lg:px-6 first:lg:pr-0 last:lg:pl-0">
                <div className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900 mb-1">
                  <AnimatedCounter
                    target={stat.numericValue}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-sm font-bold text-survey-orange mb-1">{stat.label}</div>
                <p className="text-xs text-slate-500">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-bold text-survey-orange">مرتكزات العمل</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900">
            ما يميز تجربتك مع ناشيونال تكنولوجي
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-7 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono font-bold text-survey-orange tabular-nums">
                  {item.index}.
                </span>
                <span>{item.proofMetric}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-heading text-navy-900">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}