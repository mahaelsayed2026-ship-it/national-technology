import { useEffect } from 'react';
import { X, CheckCircle2, Phone } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/siteData.js';
import { ResilientImage, WhatsAppIcon } from './SurveyingMotifs.jsx';

export function ProductDetailModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const specs = Array.isArray(product.specs) ? product.specs : [];

  const whatsappMessage = `مرحباً ناشيونال تكنولوجي، أرغب في طلب جهاز / الاستفسار عن السعر والتوافر:\n- المنتج: ${product.name}\n- الفئة: ${product.categoryLabel}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-2xl text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-navy-900">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة المواصفات"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <ResilientImage
              src={product.imageUrl}
              alt={product.name}
              fallbackTitle={product.name}
              containerClassName="aspect-[4/3] w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200"
              className="w-full h-full object-cover"
            />
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 text-slate-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-survey-orange shrink-0" />
                <span>شامل شهادة معايرة معتمدة من معمل سوهاج</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-survey-orange shrink-0" />
                <span>تدريب ميداني ومكتبي مجاني عند الاستلام</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-survey-orange mb-1">{product.arabicType}</p>
              <h2
                id="product-modal-title"
                className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight mb-3"
              >
                {product.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                {product.shortDescription}
              </p>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-xs text-slate-500">نظام التسعير والتوريد</span>
                  <span className="text-base font-bold text-navy-900">{product.priceDisplay}</span>
                </div>
                <div className="text-xs text-slate-600">{product.availabilityText}</div>
              </div>

              {specs.length > 0 && (
                <>
                  <h3 className="text-sm font-bold text-navy-900 mb-3">المواصفات الفنية القياسية</h3>
                  <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 text-xs sm:text-sm gap-1 sm:gap-4 odd:bg-white even:bg-slate-50/70"
                      >
                        <span className="sm:col-span-5 font-medium text-slate-600">{spec.label}</span>
                        <span className="sm:col-span-7 font-semibold text-navy-900 tabular-nums">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>اطلب عبر واتساب الآن</span>
              </a>
              <a
                href={`tel:+${COMPANY_INFO.phoneInternational2.replace(/\s|\+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="tabular-nums" dir="ltr">
                  {COMPANY_INFO.phoneDisplay2}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}