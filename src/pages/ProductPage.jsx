import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData.js';
import { useProducts } from '../lib/products.js';
import { formatPrice, hasDiscount, hasPrice } from '../lib/price.js';
import { ResilientImage, WhatsAppIcon } from '../components/SurveyingMotifs.jsx';

function Accordion({ title, defaultOpen = false, children }) {
  return (
    <details
      open={defaultOpen}
      className="group bg-white border border-slate-200 rounded-2xl px-5 sm:px-7"
    >
      <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="text-lg sm:text-xl font-extrabold font-heading text-navy-900">
          {title}
        </span>
        <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-slate-200 py-5">{children}</div>
    </details>
  );
}

function ProductView({ product, products }) {
  const [index, setIndex] = useState(0);

  const gallery = product.gallery.length > 0 ? product.gallery : [''];
  const current = gallery[Math.min(index, gallery.length - 1)];
  const priced = hasPrice(product);
  const discounted = hasDiscount(product);
  const saved = discounted ? Number(product.oldPrice) - Number(product.price) : 0;
  const specs = product.specs;
  const hasHighlights = product.accuracyHighlight || product.rangeHighlight;

  const similar = useMemo(
    () =>
      products
        .filter((p) => p.id !== product.id && p.category === product.category)
        .slice(0, 4),
    [products, product]
  );

  const next = () => setIndex((i) => (i + 1) % gallery.length);
  const prev = () => setIndex((i) => (i - 1 + gallery.length) % gallery.length);

  const whatsappMessage =
    `مرحباً ناشيونال تكنولوجي، أرغب في طلب جهاز / الاستفسار عن السعر والتوافر:\n- المنتج: ${product.name}\n- الفئة: ${product.categoryLabel}` +
    (priced ? `\n- السعر المعروض: ${formatPrice(product.price)} جنيه` : '');

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-8">
        {/* مسار التصفح */}
        <nav
          aria-label="مسار التصفح"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5"
        >
          <Link to="/" className="hover:text-navy-900">الرئيسية</Link>
          <span aria-hidden="true">›</span>
          <Link to="/products" className="hover:text-navy-900">المنتجات</Link>
          {product.categoryLabel && (
            <>
              <span aria-hidden="true">›</span>
              <Link
                to={`/products?category=${product.category}`}
                className="hover:text-navy-900"
              >
                {product.categoryLabel}
              </Link>
            </>
          )}
          <span aria-hidden="true">›</span>
          <span className="font-bold text-navy-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
          {/* المعرض */}
          <div className="reveal lg:col-start-1 lg:col-span-7 lg:row-start-1 bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 flex flex-col-reverse lg:flex-row gap-3 sm:gap-4">
            {gallery.length > 1 && (
              <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible lg:w-24 shrink-0">
                {gallery.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`عرض الصورة ${i + 1}`}
                    className={`w-16 h-16 lg:w-24 lg:h-24 shrink-0 rounded-lg overflow-hidden bg-slate-100 cursor-pointer border-2 transition-colors ${
                      i === index ? 'border-navy-900' : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <ResilientImage
                      src={src}
                      alt=""
                      containerClassName="w-full h-full"
                      className="w-full h-full object-contain bg-white"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 min-w-0 aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-[520px] rounded-xl bg-slate-100 overflow-hidden">
              <ResilientImage
                src={current}
                alt={product.name}
                fallbackTitle={product.name}
                containerClassName="w-full h-full"
                className="w-full h-full object-contain bg-white"
              />

              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex flex-wrap gap-2 pointer-events-none">
                {product.isOffer && (
                  <span className="bg-survey-orange text-white text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full">
                    عرض خاص
                  </span>
                )}
                {product.discountPercent ? (
                  <span className="bg-red-100 text-red-700 text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full">
                    خصم {product.discountPercent}%
                  </span>
                ) : null}
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="الصورة السابقة"
                    className="absolute top-1/2 -translate-y-1/2 right-3 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center cursor-pointer hover:bg-slate-50"
                  >
                    <ChevronRight className="w-5 h-5 text-navy-900" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="الصورة التالية"
                    className="absolute top-1/2 -translate-y-1/2 left-3 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center cursor-pointer hover:bg-slate-50"
                  >
                    <ChevronLeft className="w-5 h-5 text-navy-900" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* بيانات المنتج */}
          <div className="reveal reveal-d1 lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-2 self-start lg:sticky lg:top-40">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col gap-4">
              <div className="text-xs font-extrabold tracking-[0.16em] text-slate-500" dir="ltr">
                <span className="block text-right">{product.brand}</span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-navy-900 leading-snug">
                  {product.name}
                </h1>
                {product.arabicType && (
                  <p className="text-sm font-medium text-survey-orange mt-1">{product.arabicType}</p>
                )}
              </div>

              {priced ? (
                <div className="rounded-xl bg-slate-50 px-4 py-4 sm:px-5 space-y-2">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-navy-900 tabular-nums">
                      {formatPrice(product.price)}{' '}
                      <span className="text-lg sm:text-xl">جنيه</span>
                    </span>
                    {discounted && (
                      <span className="text-base sm:text-lg text-slate-400 line-through tabular-nums">
                        {formatPrice(product.oldPrice)} جنيه
                      </span>
                    )}
                  </div>
                  {discounted && (
                    <span className="inline-block bg-green-100 text-green-800 text-sm font-bold px-3 py-1 rounded-full tabular-nums">
                      وفّرت {formatPrice(saved)} جنيه
                    </span>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 px-4 py-4 sm:px-5 space-y-1">
                  <span className="block text-xl sm:text-2xl font-extrabold text-navy-900">
                    السعر عند الطلب
                  </span>
                  <span className="block text-sm text-slate-600">
                    {product.priceDisplay || 'تواصل معنا على واتساب ونرسل لك عرض السعر.'}
                  </span>
                </div>
              )}

              {product.availabilityText && (
                <p className="text-sm text-slate-600">{product.availabilityText}</p>
              )}

              {product.shortDescription && (
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {product.shortDescription}
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {product.categoryLabel && (
                  <span className="bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full">
                    {product.categoryLabel}
                  </span>
                )}
                {product.accuracyHighlight && (
                  <span className="bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full">
                    الدقة: {product.accuracyHighlight}
                  </span>
                )}
                {product.rangeHighlight && (
                  <span className="bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full">
                    {product.rangeHighlight}
                  </span>
                )}
              </div>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 h-14 rounded-xl bg-survey-orange hover:bg-orange-700 text-white text-base sm:text-lg font-extrabold transition-colors"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0" />
                <span>{priced ? 'اطلب الجهاز عبر واتساب' : 'اسأل عن السعر عبر واتساب'}</span>
              </a>
              <a
                href="tel:+201221111469"
                className="inline-flex items-center justify-center gap-3 h-12 rounded-xl border-2 border-navy-900 text-navy-900 text-base font-extrabold hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>اتصل بنا</span>
              </a>
            </div>
          </div>

          {/* الأقسام */}
          <div className="lg:col-start-1 lg:col-span-7 lg:row-start-2 space-y-4">
            <Accordion title="تفاصيل المنتج" defaultOpen>
              <p className="text-sm sm:text-base text-slate-700 leading-loose whitespace-pre-line">
                {product.fullDescription || product.shortDescription || 'لا توجد تفاصيل إضافية.'}
              </p>
            </Accordion>

            {(specs.length > 0 || hasHighlights) && (
              <Accordion title="مواصفات المنتج" defaultOpen>
                <div className="divide-y divide-slate-100 text-sm sm:text-base">
                  {product.accuracyHighlight && (
                    <div className="flex items-center justify-between gap-4 px-2 sm:px-4 py-3 odd:bg-slate-50 rounded-lg">
                      <span className="text-slate-500">الدقة</span>
                      <span className="font-bold text-navy-900">{product.accuracyHighlight}</span>
                    </div>
                  )}
                  {product.rangeHighlight && (
                    <div className="flex items-center justify-between gap-4 px-2 sm:px-4 py-3 odd:bg-slate-50 rounded-lg">
                      <span className="text-slate-500">المواصفة</span>
                      <span className="font-bold text-navy-900">{product.rangeHighlight}</span>
                    </div>
                  )}
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 px-2 sm:px-4 py-3 odd:bg-slate-50 rounded-lg"
                    >
                      <span className="text-slate-500">{spec.label}</span>
                      <span className="font-bold text-navy-900 tabular-nums">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </Accordion>
            )}

            <Accordion title="تقييمات العملاء">
              <p className="text-sm text-slate-500">لا توجد تقييمات بعد.</p>
            </Accordion>
          </div>
        </div>

        {/* منتجات مشابهة */}
        {similar.length > 0 && (
          <section className="pt-12 lg:pt-16">
            <div className="flex items-center gap-3 mb-6">
              <span
                aria-hidden="true"
                className="block w-1.5 h-6 bg-survey-orange"
                style={{ transform: 'skewX(-18deg)' }}
              />
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-navy-900">
                منتجات مشابهة
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {similar.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.name}
                    containerClassName="aspect-[4/3] w-full bg-slate-100 overflow-hidden"
                    className="w-full h-full object-contain bg-white"
                  />
                  <div className="p-3 sm:p-4 space-y-1">
                    <span className="block text-xs font-extrabold tracking-[0.1em] text-slate-500" dir="ltr">
                      <span className="block text-right">{item.brand}</span>
                    </span>
                    <span className="block text-sm sm:text-base font-extrabold text-navy-900 leading-snug">
                      {item.name}
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-survey-orange">
                      {hasPrice(item) ? `${formatPrice(item.price)} جنيه` : 'السعر عند الطلب'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug } = useParams();
  const { products, loading, error } = useProducts();

  if (loading) {
    return <p className="text-center text-slate-500 py-32">جاري تحميل المنتج...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-600 py-32">
        تعذر تحميل المنتج حالياً، حاول مرة أخرى بعد قليل.
      </p>
    );
  }

  const product = products.find((p) => p.id === slug);

  if (!product) {
    return (
      <div className="text-center py-32 space-y-4">
        <h1 className="text-2xl font-extrabold font-heading text-navy-900">المنتج غير موجود</h1>
        <p className="text-slate-600">ممكن يكون اتحذف أو الرابط غير صحيح.</p>
        <Link
          to="/products"
          className="inline-block px-6 py-3 rounded-lg bg-navy-900 text-white font-bold"
        >
          عرض كل المنتجات
        </Link>
      </div>
    );
  }

  return <ProductView key={product.id} product={product} products={products} />;
}