import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageRoute } from '../constants.js';
import { buildWhatsAppUrl } from '../data/siteData.js';
import { parseContent, useArticles } from '../lib/articles.js';
import { PageHero } from '../components/PageHero.jsx';
import { WhatsAppIcon } from '../components/SurveyingMotifs.jsx';

// صورة المقال: بتظهر بس لو موجودة وشغالة، وإلا مفيش مكان صورة خالص
function ArticleCover({ src, title, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;

  return (
    <div className={`overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={title}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export function ArticlesPage({ onNavigate }) {
  const { articles, loading, error } = useArticles();
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [activeArticle, setActiveArticle] = useState(null);

  // الأقسام بتتجاب من المقالات المنشورة نفسها
  const categories = useMemo(
    () => ['الكل', ...new Set(articles.map((a) => a.category).filter(Boolean))],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'الكل') return articles;
    return articles.filter((art) => art.category === selectedCategory);
  }, [selectedCategory, articles]);

  const openArticle = (article) => {
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    const blocks = parseContent(activeArticle.content);

    return (
      <div className="bg-white text-slate-900 min-h-screen">
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
            <button
              type="button"
              onClick={() => {
                setActiveArticle(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-navy-900 hover:text-survey-orange transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة إلى جميع المقالات</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              {activeArticle.category && (
                <>
                  <span className="font-bold text-survey-orange">{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {activeArticle.publishDate && (
                <>
                  <span>{activeArticle.publishDate}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{activeArticle.readTime}</span>
              {activeArticle.author && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.author}</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-navy-900 leading-tight">
              {activeArticle.title}
            </h1>
          </div>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          {activeArticle.imageUrl && (
            <ArticleCover
              src={activeArticle.imageUrl}
              title={activeArticle.title}
              className="aspect-[16/9] w-full rounded-xl border border-slate-200"
            />
          )}

          {activeArticle.excerpt && (
            <p className="text-base sm:text-lg font-medium text-slate-700 leading-relaxed">
              {activeArticle.excerpt}
            </p>
          )}

          <div className="space-y-4">
            {blocks.map((block, idx) =>
              block.type === 'h' ? (
                <h2
                  key={idx}
                  className="text-xl sm:text-2xl font-bold font-heading text-navy-900 pt-4"
                >
                  {block.text}
                </h2>
              ) : (
                <p key={idx} className="text-base text-slate-600 leading-relaxed whitespace-pre-line">
                  {block.text}
                </p>
              )
            )}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold font-heading text-navy-900">
                هل لديك استفسار فني حول هذا الموضوع أو تحتاج ترشيح جهاز لمشروعك؟
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                فريق المكتب الفني ومعمل المعايرة في سوهاج جاهز للرد المباشر على استفسارات المهندسين.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  `مرحباً ناشيونال تكنولوجي، قرأت مقال (${activeArticle.title}) وأرغب في استشارة فنية.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>اسأل مهندساً عبر واتساب</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.Products)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                تصفح الأجهزة
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow={
          <>
            <span className="text-survey-orange-bright font-bold">المكتبة المعرفية المساحية</span>
            <span aria-hidden="true">·</span>
            <span>أدلة عملية للمهندسين والمساحين</span>
          </>
        }
        title="مقالات وشروحات هندسية في المساحة، المعايرة، واختبارات التربة"
        description="خلاصة الخبرات الميدانية والمكتبية لمهندسي ناشيونال تكنولوجي لمساعدتك في اختيار المعدات المناسبة وضبط دقة أعمالك المساحية."
      />

      {categories.length > 2 && (
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div
              role="tablist"
              aria-label="تصنيف المقالات الهندسية"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <p className="text-center text-slate-500 py-16">جاري تحميل المقالات...</p>
        ) : error ? (
          <p className="text-center text-red-600 py-16">
            تعذر تحميل المقالات حالياً، حاول مرة أخرى بعد قليل.
          </p>
        ) : filteredArticles.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-2">
            <h2 className="text-xl font-bold font-heading text-navy-900">
              لا توجد مقالات منشورة حالياً
            </h2>
            <p className="text-sm text-slate-600">سنضيف مقالات جديدة قريباً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-slate-200 border-t-[3px] border-t-survey-orange hover:border-slate-300 hover:border-t-survey-orange overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  {article.imageUrl && (
                    <button
                      type="button"
                      onClick={() => openArticle(article)}
                      className="group block w-full text-right cursor-pointer"
                    >
                      <ArticleCover
                        src={article.imageUrl}
                        title={article.title}
                        className="aspect-[4/3] w-full border-b border-slate-100"
                      />
                    </button>
                  )}

                  <div className={article.imageUrl ? 'p-6 space-y-3' : 'p-7 sm:p-8 space-y-4'}>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                      {article.category && (
                        <>
                          <span className="font-bold text-survey-orange">{article.category}</span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      {article.publishDate && (
                        <>
                          <span>{article.publishDate}</span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span>{article.readTime}</span>
                    </div>

                    <h2
                      className={`font-extrabold font-heading text-navy-900 leading-snug ${
                        article.imageUrl ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openArticle(article)}
                        className="text-right hover:text-survey-orange transition-colors cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h2>

                    <p
                      className={`text-slate-600 leading-relaxed ${
                        article.imageUrl
                          ? 'text-sm line-clamp-3'
                          : 'text-base sm:text-lg leading-loose line-clamp-6'
                      }`}
                    >
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => openArticle(article)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-navy-900 hover:text-survey-orange transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>قراءة المقال كاملاً</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}