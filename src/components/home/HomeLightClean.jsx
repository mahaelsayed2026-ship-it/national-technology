import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  MapPin,
  Users,
} from 'lucide-react';
import { PageRoute } from '../../constants.js';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  PROJECTS_DATA,
  SERVICES_DATA,
  SITE_IMAGES,
  STATS_DATA,
  WHY_CHOOSE_US,
} from '../../data/siteData.js';
import { useProducts } from '../../lib/products.js';
import { useHeroSlides } from '../../lib/slides.js';
import { AnimatedCounter } from '../AnimatedCounter.jsx';
import {
  ResilientImage,
  TopographicContours,
  WhatsAppIcon,
} from '../SurveyingMotifs.jsx';

const STAT_ICONS = [CalendarDays, MapPin, Users, Crosshair];

export function HomeLightClean({ onNavigate, onSelectProduct }) {
  const { products } = useProducts();
  const featuredProducts = products.filter((p) => p.featured);

  const { slides: remoteSlides, loading: slidesLoading } = useHeroSlides();
  const staticSlides = SITE_IMAGES.heroSlides.map((url, i) => ({
    id: `static-${i}`,
    imageUrl: url,
    alt: '',
  }));
  // لو الأدمن ضاف صور تظهر هي، وإلا ترجع الصور الثابتة
  const slides = slidesLoading ? [] : remoteSlides.length > 0 ? remoteSlides : staticSlides;

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setCurrentSlide(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    if (slides.length) setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    if (slides.length) setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* 1. IMAGE SLIDER */}
      <section
        aria-label="معرض صور ناشيونال تكنولوجي"
        className="relative w-full overflow-hidden bg-slate-900"
        dir="ltr"
      >
        <div className="relative w-full h-[70vh] min-h-[450px] max-h-[850px]">
          {slides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.alt || `صورة ${index + 1} من معرض ناشيونال تكنولوجي`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                currentSlide === index ? 'opacity-100' : 'opacity-0'
              }`}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          ))}

          {/* Previous button */}
          <button
            type="button"
            onClick={previousSlide}
            aria-label="الصورة السابقة"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10
              w-11 h-11 sm:w-12 sm:h-12 rounded-full
              bg-black/45 hover:bg-black/70 text-white
              flex items-center justify-center transition-colors
              cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="الصورة التالية"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10
              w-11 h-11 sm:w-12 sm:h-12 rounded-full
              bg-black/45 hover:bg-black/70 text-white
              flex items-center justify-center transition-colors
              cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slider dots */}
          <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`الانتقال إلى الصورة ${index + 1}`}
                aria-current={currentSlide === index ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === index
                    ? 'w-8 bg-white'
                    : 'w-2.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. HERO TEXT CONTENT */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <TopographicContours variant="light" className="absolute inset-0 w-full h-full" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">

            <div className="flex flex-wrap justify-center items-center gap-2 text-xs sm:text-sm text-slate-600">
              <span className="font-bold text-survey-orange">المقر الرئيسي: سوهاج</span>
              <span aria-hidden="true">·</span>
              <span>أعمال مساحية ومعمل معايرة</span>
              <span aria-hidden="true">·</span>
              <span>معدات أصلية</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold font-heading leading-[1.22] tracking-tight text-navy-900">
              شريكك الهندسي المعتمد للأعمال والأجهزة المساحية في صعيد مصر
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              تجمع <strong className="text-navy-900 font-bold">ناشيونال تكنولوجي</strong> بين
              الاحترافية الميدانية في الرفع والتوقيع المساحي ونظم GIS، ومعمل المعايرة البصري
              المعتمد، وتوريد أجهزة Leica وTopcon وSokkia الأصلية مع التدريب العملي للمهندسين.
            </p>

            <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.Products)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>تصفح الأجهزة والمعدات</span>
                <ArrowLeft className="w-4 h-4 text-survey-orange-bright shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate(PageRoute.Services)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 hover:border-navy-900 bg-white text-navy-900 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>استكشف خدماتنا المساحية</span>
              </button>
            </div>

           

          </div>
        </div>
      </section>

            {/* 2. ANIMATED STATS BAR */}
      <section
        aria-label="أرقام وإنجازات"
        className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {STATS_DATA.map((stat, i) => {
              const Icon = STAT_ICONS[i % STAT_ICONS.length];
              return (
                <div
                  key={stat.id}
                  className="relative overflow-hidden rounded-2xl border border-slate-200 border-t-[3px] border-t-survey-orange bg-slate-50 px-3 sm:px-6 py-6 sm:py-8 text-center"
                >
                  <div className="mx-auto mb-4 sm:mb-5 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-survey-orange" strokeWidth={1.8} />
                  </div>
                  <div className="text-2xl sm:text-3xl lg:text-[2rem] xl:text-[2.3rem] font-extrabold font-heading text-navy-900 leading-tight tabular-nums">
                    <AnimatedCounter
                      target={stat.numericValue}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="mt-3 text-sm sm:text-base font-extrabold text-survey-orange">
                    {stat.label}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    {stat.context}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES CARDS */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold text-survey-orange">خدمات هندسية متكاملة</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900">
              أربعة قطاعات تخصصية تحت سقف واحد في سوهاج
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.Services)}
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-survey-orange transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>استعراض كافة الخدمات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-7 sm:p-8 flex flex-col justify-between gap-6 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono font-bold text-survey-orange tabular-nums">
                    {service.index}.
                  </span>
                  <span className="text-xs text-slate-400">ناشيونال تكنولوجي</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-navy-900">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.shortSummary}
                </p>

                <ul className="pt-2 space-y-2 text-xs sm:text-sm text-slate-600">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-survey-orange shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <a
                  href={buildWhatsAppUrl(service.whatsappInquiryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-survey-orange hover:text-orange-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>طلب الخدمة عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate(PageRoute.Services)}
                  className="text-xs font-semibold text-navy-900 hover:text-survey-orange transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  التفاصيل الكاملة
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="py-16 lg:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold text-survey-orange">معرض الأجهزة والمعدات الأصلية</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900">
                أجهزة مساحية مختارة بضمان رسمي ومعايرة مجانية
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.Products)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy-900 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>عرض جميع الأجهزة والملحقات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => {
              const orderMsg = `مرحباً ناشيونال تكنولوجي، أرغب في طلب جهاز: ${product.name} ومعرفة السعر والتفاصيل.`;
              return (
                <article
                  key={product.id}
                  className="rounded-xl bg-white border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full text-right cursor-pointer"
                    >
                      <ResilientImage
                        src={product.imageUrl}
                        alt={product.name}
                        containerClassName="aspect-[4/3] w-full bg-slate-100 border-b border-slate-100 overflow-hidden"
                        className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                      />
                    </button>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-navy-900">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.accuracyHighlight}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold font-heading text-navy-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-right hover:text-survey-orange transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {product.shortDescription}
                      </p>

                      <p className="pt-1 text-xs font-bold text-navy-800">{product.priceDisplay}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex flex-col gap-2">
                    <a
                      href={buildWhatsAppUrl(orderMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>اطلب عبر واتساب</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full py-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      المواصفات الفنية الكاملة
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-bold text-survey-orange">لماذا ناشيونال تكنولوجي؟</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900 leading-tight">
              ثقة هندسية مبنية على الدقة، السرعة، والضمان الحقيقي
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              ندرك قيمة الوقت والدقة في المواقع الإنشائية؛ لذا وفرنا للمهندسين وشركات المقاولات في
              سوهاج والصعيد كافة خدمات الرصد والمعايرة والتوريد دون الحاجة للسفر خارج المحافظة.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-bold text-survey-orange tabular-nums">
                    {item.index}.
                  </span>
                  <span className="font-medium text-navy-800">{item.proofMetric}</span>
                </div>
                <h3 className="text-lg font-bold font-heading text-navy-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PREVIOUS PROJECTS */}
      <section className="py-16 lg:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-bold text-survey-orange">سابقة الأعمال والخبرات</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900">
              مشروعات طرق، مرافق، ومدن جديدة نفخر بالمشاركة فيها
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS_DATA.map((project) => (
              <article
                key={project.id}
                className="rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-navy-900 tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-navy-900 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-navy-900 tabular-nums">{project.scopeMetric}</span>
                  <span className="font-semibold text-survey-orange tabular-nums">
                    {project.accuracyMetric}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BIG CTA BANNER */}
      <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto rounded-2xl bg-navy-900 text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden">
          <TopographicContours variant="dark" className="absolute inset-0 w-full h-full opacity-60" />
          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold text-survey-orange-bright">
                استشارة هندسية وتسعير سريع
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading leading-tight">
                تواصل مع فريقنا المساحي ومعمل المعايرة في سوهاج اليوم
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                سواء كنت تبحث عن رفع مساحي لموقع جديد، معايرة سريعة لأجهزتك، أو شراء معدات مساحية
                أصلية — فريقنا جاهز لخدمتك فوراً.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  'مرحباً ناشيونال تكنولوجي، أرغب في الاستفسار وطلب عرض سعر.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-survey-orange-bright hover:bg-survey-orange text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>راسلنا عبر واتساب</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.Contact)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-600 hover:border-white text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>بيانات المقر والاتصال</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}