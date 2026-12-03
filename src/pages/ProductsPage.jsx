import { useMemo, useState } from 'react';
import {
  Search,
  RotateCcw,
  LayoutGrid,
  Crosshair,
  Wrench,
  Ruler,
  FlaskConical,
} from 'lucide-react';
import { ProductCategory } from '../constants.js';
import { PageHero } from '../components/PageHero.jsx';
import {
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES_META,
} from '../data/siteData.js';
import { useProducts } from '../lib/products.js';
import { formatPrice, hasDiscount, hasPrice } from '../lib/price.js';
import {
  ResilientImage,
  WhatsAppIcon,
} from '../components/SurveyingMotifs.jsx';

const CATEGORY_ICONS = {
  [ProductCategory.All]: LayoutGrid,
  [ProductCategory.Survey]: Crosshair,
  [ProductCategory.Accessories]: Wrench,
  [ProductCategory.MeasuringLaser]: Ruler,
  [ProductCategory.SoilLab]: FlaskConical,
};

export function ProductsPage({ onSelectProduct, category, onCategoryChange }) {
  const { products: PRODUCTS_DATA, loading, error } = useProducts();

  const selectedCategory = category;
  const setSelectedCategory = onCategoryChange;
  const [selectedBrand, setSelectedBrand] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  // البراندات الموجودة فعلاً في القسم المختار
  const brandsInCategory = useMemo(() => {
    const inCategory = PRODUCTS_DATA.filter(
      (product) =>
        selectedCategory === ProductCategory.All || product.category === selectedCategory
    );
    return ['الكل', ...new Set(inCategory.map((product) => product.brand))];
  }, [selectedCategory, PRODUCTS_DATA]);

  // لو البراند المختار مش موجود في القسم الجديد، نرجع لـ "الكل"
  const activeBrand = brandsInCategory.includes(selectedBrand) ? selectedBrand : 'الكل';

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((product) => {
      const matchesCategory =
        selectedCategory === ProductCategory.All || product.category === selectedCategory;
      const matchesBrand = activeBrand === 'الكل' || product.brand === activeBrand;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.arabicType.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q);

      return matchesCategory && matchesBrand && matchesQuery;
    });
  }, [selectedCategory, activeBrand, searchQuery, PRODUCTS_DATA]);

  const handleResetFilters = () => {
    setSelectedCategory(ProductCategory.All);
    setSelectedBrand('الكل');
    setSearchQuery('');
  };

  // نعرض شريط البراند فقط لو في أكتر من براند في القسم
  const showBrandFilter = brandsInCategory.length > 2;

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow={
          <>
            <span className="text-survey-orange-bright font-bold">الأجهزة والمنتجات</span>
            <span aria-hidden="true">·</span>
            <span>Bosch · Topcon · Sokkia · Wiseman</span>
          </>
        }
        title="أجهزة مساحية من أشهر البراندات"
        description="اختر الجهاز وكلّمنا على واتساب، ونرد عليك بالسعر والتوافر."
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div
            role="tablist"
            aria-label="تصنيف المنتجات حسب الفئة"
            className="flex items-center gap-2.5 overflow-x-auto pb-1.5 -mx-1 px-1"
          >
            {PRODUCT_CATEGORIES_META.map((cat) => {
              const active = selectedCategory === cat.id;
              const Icon = CATEGORY_ICONS[cat.id] || LayoutGrid;
              const count =
                cat.id === ProductCategory.All
                  ? PRODUCTS_DATA.length
                  : PRODUCTS_DATA.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-navy-900 border-navy-900 text-white shadow-[0_3px_0_0_#e8590c]'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-survey-orange hover:text-survey-orange'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.9} />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] font-bold rounded-full px-2 py-px tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {showBrandFilter ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500 ml-2">العلامة التجارية:</span>
                {brandsInCategory.map((brand) => {
                  const active = activeBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-survey-orange border-survey-orange text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-survey-orange hover:text-survey-orange'
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div />
            )}

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم الجهاز أو الموديل..."
                aria-label="البحث في المنتجات"
                className="w-full pr-10 pl-4 py-2 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm bg-slate-50 focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between text-xs sm:text-sm text-slate-600">
          <span className="tabular-nums">
            إجمالي النتائج المعروضة: <strong className="text-navy-900">{filteredProducts.length}</strong>{' '}
            من أصل <strong className="text-navy-900">{PRODUCTS_DATA.length}</strong> منتجاً
          </span>
          {(selectedCategory !== ProductCategory.All ||
            activeBrand !== 'الكل' ||
            searchQuery.trim() !== '') && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-survey-orange hover:text-orange-700 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة ضبط الفلاتر</span>
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-center text-slate-500 py-16">جاري تحميل المنتجات...</p>
        ) : error ? (
          <p className="text-center text-red-600 py-16">
            تعذر تحميل المنتجات حالياً، حاول مرة أخرى بعد قليل.
          </p>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-4">
            <h2 className="text-xl font-bold font-heading text-navy-900">
              لا توجد أجهزة مطابقة لمعايير البحث الحالية
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              يمكنك إعادة ضبط الفلاتر لعرض جميع الأجهزة، أو مراسلتنا عبر واتساب لتوفير أي موديل خاص
              لمشروعك.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                عرض جميع المنتجات
              </button>
              <a
                href={buildWhatsAppUrl(
                  `مرحباً ناشيونال تكنولوجي، أبحث عن جهاز مساحي غير معروض (${searchQuery || 'طلب خاص'}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-survey-orange text-white text-sm font-bold whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>اسأل عن الموديل عبر واتساب</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const priced = hasPrice(product);
              const discounted = hasDiscount(product);
              const whatsappOrderText =
                `مرحباً ناشيونال تكنولوجي، أرغب في طلب جهاز / عرض سعر:\n- المنتج: ${product.name}\n- التصنيف: ${product.categoryLabel}` +
                (priced ? `\n- السعر المعروض: ${formatPrice(product.price)} جنيه` : '');

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="block w-full text-right cursor-pointer"
                      >
                        <ResilientImage
                          src={product.imageUrl}
                          alt={product.name}
                          containerClassName="aspect-[4/3] w-full bg-slate-100 border-b border-slate-100 overflow-hidden"
                          className="w-full h-full object-contain bg-white transition-transform duration-200 hover:scale-[1.02]"
                        />
                      </button>

                      {(product.isOffer || product.discountPercent) && (
                        <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 pointer-events-none">
                          {product.isOffer && (
                            <span className="bg-survey-orange text-white text-xs font-extrabold px-3 py-1 rounded-full">
                              عرض خاص
                            </span>
                          )}
                          {product.discountPercent ? (
                            <span className="bg-red-100 text-red-700 text-xs font-extrabold px-3 py-1 rounded-full">
                              خصم {product.discountPercent}%
                            </span>
                          ) : null}
                        </div>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-navy-900">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.categoryLabel}</span>
                      </div>

                      <div>
                        <h2 className="text-lg sm:text-xl font-bold font-heading text-navy-900 leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-right hover:text-survey-orange transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h2>
                        <p className="text-xs font-medium text-survey-orange mt-0.5">
                          {product.arabicType}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {product.shortDescription}
                      </p>

                      {(product.accuracyHighlight || product.rangeHighlight) && (
                        <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600 tabular-nums">
                          {product.accuracyHighlight && (
                            <div className="flex items-center justify-between gap-2">
                              <span>الدقة:</span>
                              <span className="font-semibold text-navy-900">
                                {product.accuracyHighlight}
                              </span>
                            </div>
                          )}
                          {product.rangeHighlight && (
                            <div className="flex items-center justify-between gap-2">
                              <span>المواصفة:</span>
                              <span className="font-semibold text-navy-900">
                                {product.rangeHighlight}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="pt-1">
                        {priced ? (
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <span className="text-lg font-extrabold text-navy-900 tabular-nums">
                              {formatPrice(product.price)} جنيه
                            </span>
                            {discounted && (
                              <span className="text-sm text-slate-400 line-through tabular-nums">
                                {formatPrice(product.oldPrice)} جنيه
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="block text-sm font-bold text-navy-900">
                            {product.priceDisplay || 'السعر عند الطلب'}
                          </span>
                        )}
                        <span className="block text-xs text-slate-500 mt-0.5">
                          {product.availabilityText}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch gap-2.5">
                    <a
                      href={buildWhatsAppUrl(whatsappOrderText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>اطلب عبر واتساب</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      التفاصيل
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}