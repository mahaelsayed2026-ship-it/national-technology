import heroImage from '../assets/images/hero_surveying_sohag_1793179262991.jpg';

export function PageHero({
  eyebrow,
  title,
  description,
  image = heroImage,
  imageClassName = 'object-[center_25%]',
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover -scale-x-100 ${imageClassName}`}
      />
      <div className="absolute inset-0 bg-linear-to-l from-navy-950/90 via-navy-950/80 to-navy-950/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-3xl space-y-3">
          {eyebrow && (
            <div className="reveal flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300">
              {eyebrow}
            </div>
          )}
          <h1 className="reveal reveal-d1 text-3xl sm:text-5xl font-extrabold font-heading leading-tight">
            {title}
          </h1>
          {description && (
            <p className="reveal reveal-d2 text-sm sm:text-base text-slate-200 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}