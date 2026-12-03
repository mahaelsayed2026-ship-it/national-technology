import { useState } from 'react';
import { Menu, X, MapPin, Phone, Clock, Mail, ChevronDown, ChevronLeft } from 'lucide-react';
import { PageRoute, ProductCategory } from '../constants.js';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  WHATSAPP_NUMBER,
  WHATSAPP_NUMBER_2,
} from '../data/siteData.js';
import { WhatsAppIcon } from './SurveyingMotifs.jsx';
import logo from '../assets/images/logo_icon.png';


function RulerDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-3.5 bg-navy-950 border-b-2 border-survey-orange"
    >
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="rulerMinor" width="10" height="14" patternUnits="userSpaceOnUse">
            <line x1="0.5" y1="0" x2="0.5" y2="4" stroke="white" strokeOpacity="0.7" />
          </pattern>
          <pattern id="rulerMid" width="50" height="14" patternUnits="userSpaceOnUse">
            <line x1="0.5" y1="0" x2="0.5" y2="8" stroke="white" strokeOpacity="0.85" />
          </pattern>
          <pattern id="rulerMajor" width="100" height="14" patternUnits="userSpaceOnUse">
            <line x1="0.5" y1="0" x2="0.5" y2="12" stroke="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rulerMinor)" />
        <rect width="100%" height="100%" fill="url(#rulerMid)" />
        <rect width="100%" height="100%" fill="url(#rulerMajor)" />
      </svg>
    </div>
  );
}
const NAV_ITEMS = [
  { key: 'home', route: PageRoute.Home, label: 'الرئيسية' },
  {
    key: 'products',
    label: 'المنتجات',
    panelWidth: 'w-80',
    activeRoutes: [PageRoute.Products],
    children: [
      {
        key: 'survey',
        route: PageRoute.Products,
        options: { category: ProductCategory.Survey },
        label: 'الأجهزة المساحية',
        desc: 'توتال ستيشن وGPS وموازين القامة',
      },
      {
        key: 'accessories',
        route: PageRoute.Products,
        options: { category: ProductCategory.Accessories },
        label: 'اكسسوارات الأجهزة المساحية',
        desc: 'حوامل وعواكس وملحقات',
      },
      {
        key: 'measuring',
        route: PageRoute.Products,
        options: { category: ProductCategory.MeasuringLaser },
        label: 'أجهزة القياس والليزر',
        desc: 'ميزان ليزر وقياس مسافات',
      },
      {
        key: 'soil',
        route: PageRoute.Products,
        options: { category: ProductCategory.SoilLab },
        label: 'أجهزة معامل التربة',
        desc: 'مناخل وبروكتور ومعدات الاختبار',
      },
    ],
  },
  {
    key: 'services',
    label: 'خدماتنا',
    panelWidth: 'w-96',
    activeRoutes: [PageRoute.Services, PageRoute.Maintenance, PageRoute.Rentals],
    children: [
      {
        key: 'survey-works',
        route: PageRoute.Services,
        label: 'الأعمال المساحية',
        desc: 'رفع وتوقيع وحساب كميات',
      },
      {
        key: 'maintenance-survey',
        route: PageRoute.Maintenance,
        options: { section: 'survey' },
        label: 'صيانة الأجهزة المساحية',
        desc: 'إصلاح ومعايرة التوتال ستيشن وGPS والموازين',
      },
      {
        key: 'maintenance-measuring',
        route: PageRoute.Maintenance,
        options: { section: 'measuring' },
        label: 'صيانة أجهزة القياس والليزر',
        desc: 'إصلاح وضبط أجهزة الليزر والقياس',
      },
      {
        key: 'rentals',
        route: PageRoute.Rentals,
        label: 'تأجير الأجهزة',
        desc: 'توتال ستيشن وGPS وميزان',
      },
    ],
  },
  { key: 'about', route: PageRoute.About, label: 'من نحن' },
  { key: 'articles', route: PageRoute.Articles, label: 'المقالات' },
];

export function Navbar({
  currentPage,
  onNavigate,
  homeDirection,
  productCategory,
  maintenanceSection,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpenMenu, setMobileOpenMenu] = useState(null);

  const isDarkHeader = false;

  const headerClasses = isDarkHeader
    ? 'bg-navy-950/95 border-slate-800 text-white'
    : 'bg-white/95 border-slate-200 text-navy-900 shadow-sm';

  const handleSelectRoute = (route, options) => {
    onNavigate(route, options);
    setMobileMenuOpen(false);
    setOpenMenu(null);
    setMobileOpenMenu(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isChildActive = (child) => {
    if (currentPage !== child.route) return false;
    if (child.options?.category) return productCategory === child.options.category;
    if (child.options?.section) return maintenanceSection === child.options.section;
    return true;
  };

  const desktopLinkClass = (isActive) =>
    `py-2 border-b-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? isDarkHeader
          ? 'border-survey-orange-bright text-white font-bold'
          : 'border-survey-orange text-navy-900 font-bold'
        : isDarkHeader
          ? 'border-transparent text-slate-300 hover:text-white'
          : 'border-transparent text-slate-600 hover:text-navy-900'
    }`;

  const mobileLinkClass = (isActive) =>
    `w-full text-right px-3 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
      isActive
        ? isDarkHeader
          ? 'bg-navy-800 text-survey-orange-bright'
          : 'bg-slate-100 text-survey-orange'
        : isDarkHeader
          ? 'text-slate-200 hover:bg-navy-900'
          : 'text-slate-700 hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar */}
      <div className="hidden md:block bg-navy-950 text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <span>{COMPANY_INFO.workingHours}</span>
            <span>سوهاج، مصر</span>
            <span className="font-mono tabular-nums" dir="ltr">
              {COMPANY_INFO.phoneInternational}
            </span>
          </div>
          <span className="hidden lg:inline font-semibold text-white">
            توريد وصيانة أجهزة القياس والليزر والأعمال المساحية والتدريبات
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className={`backdrop-blur-md transition-colors ${headerClasses}`}>
        <div className="max-w-7xl mx-auto h-16 md:h-[92px] px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => handleSelectRoute(PageRoute.Home)}
            aria-label="ناشيونال تكنولوجي - الرئيسية"
            className="flex items-center gap-2 md:gap-3.5 min-w-0 shrink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-survey-orange"
          >
            <img src={logo} alt="" className="h-10 sm:h-12 md:h-[62px] w-auto shrink-0" />
            <span className="flex flex-col items-start leading-tight">
              <span
                className={`text-[0.95rem] sm:text-lg md:text-[1.4rem] font-extrabold font-heading whitespace-nowrap ${
                  isDarkHeader ? 'text-white' : 'text-navy-900'
                }`}
              >
                ناشيونال تكنولوجي
              </span>
              <span
                dir="ltr"
                className="text-[0.5rem] sm:text-[0.65rem] md:text-xs font-bold tracking-[0.1em] sm:tracking-[0.2em] whitespace-nowrap"
              >
                <span className="text-[#E5222B]">NATIONAL</span>{' '}
                <span className="text-[#4A86C6]">TECHNOLOGY</span>
              </span>
            </span>
          </button>

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden xl:flex items-center gap-9 xl:gap-12 text-[0.95rem] xl:text-base font-medium"
          >
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const isActive = item.activeRoutes.includes(currentPage);
                const isOpen = openMenu === item.key;
                return (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(item.key)}
                    onMouseLeave={() => setOpenMenu(null)}
                    onKeyDown={(e) => e.key === 'Escape' && setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMenu(isOpen ? null : item.key)}
                      className={`${desktopLinkClass(isActive)} inline-flex items-center gap-1.5`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute top-full right-0 pt-3 z-50">
                        <div
                          className={`${item.panelWidth} rounded-xl border shadow-xl p-4 flex gap-4 ${
                            isDarkHeader
                              ? 'bg-navy-900 border-slate-700'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex-1 space-y-1">
                            {item.children.map((child) => (
                              <button
                                key={child.key}
                                type="button"
                                onClick={() => handleSelectRoute(child.route, child.options)}
                                className={`block w-full text-right px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                                  isChildActive(child)
                                    ? 'bg-slate-100'
                                    : isDarkHeader
                                      ? 'hover:bg-navy-800'
                                      : 'hover:bg-slate-50'
                                }`}
                              >
                                <span
                                  className={`block text-sm font-bold ${
                                    isDarkHeader && !isChildActive(child)
                                      ? 'text-white'
                                      : 'text-navy-900'
                                  }`}
                                >
                                  {child.label}
                                </span>
                                <span className="block text-xs text-slate-500">{child.desc}</span>
                              </button>
                            ))}
                          </div>

                          {item.promo && (
                            <div className="w-52 shrink-0 rounded-lg bg-navy-950 text-white p-4 flex flex-col justify-between gap-4">
                              <div className="space-y-1">
                                <p className="text-xs font-semibold text-survey-orange-bright">
                                  جهازك واقف؟
                                </p>
                                <p className="text-sm font-bold leading-relaxed">
                                  نعايره ونسلمه لك في نفس اليوم
                                </p>
                              </div>
                              <a
                                href={buildWhatsAppUrl('مرحباً ناشيونال تكنولوجي، جهازي يحتاج صيانة ومعايرة.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-[#128C7E] hover:bg-[#0E7266] text-xs font-bold transition-colors"
                              >
                                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                                <span>كلمنا على واتساب</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelectRoute(item.route)}
                  className={desktopLinkClass(currentPage === item.route)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl('مرحباً ناشيونال تكنولوجي، أرغب في الحصول على عرض سعر.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 sm:px-5 md:px-7 py-2 md:py-3 text-[0.7rem] sm:text-sm md:text-base font-bold rounded-lg bg-survey-orange hover:bg-orange-700 text-white transition-colors whitespace-nowrap"
            >
              اطلب عرض سعر
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className={`xl:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                isDarkHeader
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-navy-900 hover:bg-slate-100'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <RulerDivider />

        {mobileMenuOpen && (
          <div
            className={`xl:hidden border-t px-4 py-4 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto ${
              isDarkHeader
                ? 'bg-navy-950 border-slate-800 text-white'
                : 'bg-white border-slate-200 text-navy-900'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const isOpen = mobileOpenMenu === item.key;
                return (
                  <div key={item.key}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setMobileOpenMenu(isOpen ? null : item.key)}
                      className={`${mobileLinkClass(item.activeRoutes.includes(currentPage))} flex items-center justify-between`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pr-4 pt-1 space-y-1">
                        {item.children.map((child) => (
                          <button
                            key={child.key}
                            type="button"
                            onClick={() => handleSelectRoute(child.route, child.options)}
                            className={mobileLinkClass(isChildActive(child))}
                          >
                            {child.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelectRoute(item.route)}
                  className={mobileLinkClass(currentPage === item.route)}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelectRoute(PageRoute.Contact)}
              className={mobileLinkClass(currentPage === PageRoute.Contact)}
            >
              بيانات التواصل
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* الفوتر                                                              */
/* ------------------------------------------------------------------ */

const FACEBOOK_URL = 'https://www.facebook.com/nationaltechnologygr0up';

const FOOTER_QUICK_LINKS = [
  { route: PageRoute.Home, label: 'الرئيسية' },
  { route: PageRoute.Products, label: 'المنتجات' },
  { route: PageRoute.About, label: 'من نحن' },
  { route: PageRoute.Articles, label: 'المقالات' },
  { route: PageRoute.Contact, label: 'اتصل بنا' },
];

const FOOTER_SERVICE_LINKS = [
  { route: PageRoute.Services, label: 'الأعمال المساحية' },
  { route: PageRoute.Products, label: 'الأجهزة المساحية' },
  { route: PageRoute.Maintenance, label: 'الصيانة والمعايرة' },
  { route: PageRoute.Rentals, label: 'تأجير الأجهزة' },
];

function FooterRuler() {
  return (
    <div aria-hidden="true">
      <div className="h-[3px] bg-survey-orange" />
      <div
        className="h-5 bg-navy-900"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '100px 14px, 50px 10px, 10px 6px',
          backgroundPosition: 'left bottom',
          backgroundRepeat: 'repeat-x',
        }}
      />
    </div>
  );
}

function FooterLogo() {
  return (
    <div dir="ltr" className="self-start flex items-center gap-4">
      <svg
        aria-hidden="true"
        viewBox="0 0 112 64"
        className="w-[78px] h-[45px] md:w-[90px] md:h-[51px] shrink-0"
      >
        <g transform="translate(16 0) skewX(-14)">
          <path d="M6 60V6h12l22 34V6h12v54H40L18 26v34z" fill="#e8590c" />
          <path d="M60 6h44v12H88v42H76V18H60z" fill="#ffffff" />
        </g>
      </svg>
      <div className="flex flex-col gap-1.5" style={{ fontFamily: "'Montserrat', sans-serif" }}>
        <span className="block font-extrabold text-[26px] md:text-[30px] leading-none text-white">
          NATIONAL
        </span>
        <span className="block font-extrabold text-[26px] md:text-[30px] leading-none text-white">
          TECHNOLOGY
        </span>
        <span className="block font-medium text-[13px] md:text-sm text-slate-200 mt-0.5">
          Surveying Solutions
        </span>
      </div>
    </div>
  );
}

function FooterHeading({ children }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="block w-[5px] h-5 bg-survey-orange"
        style={{ transform: 'skewX(-18deg)' }}
      />
      <h3 className="text-lg md:text-[19px] font-bold text-white">{children}</h3>
    </div>
  );
}

function FooterLinkList({ links, go }) {
  return (
    <ul className="flex flex-col gap-1 md:gap-2 text-[15px]">
      {links.map((link) => (
        <li key={link.label}>
          <button
            type="button"
            onClick={() => go(link.route)}
            className="flex items-center gap-2 min-h-11 md:min-h-0 md:py-1 text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-3.5 h-3.5 text-survey-orange-bright shrink-0" strokeWidth={3} />
            <span>{link.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function FooterContactIcon({ children }) {
  return (
    <span
      aria-hidden="true"
      className="shrink-0 w-9 h-9 rounded-full bg-survey-orange text-white flex items-center justify-center"
    >
      {children}
    </span>
  );
}

const SOCIAL_BTN =
  'w-11 h-11 flex items-center justify-center rounded-lg border border-white/25 text-white hover:border-survey-orange-bright hover:text-survey-orange-bright transition-colors';

export function Footer({ onNavigate }) {
  const go = (route) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-300">
      <FooterRuler />

      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        {/* زخرفة: دوائر مساحية خفيفة */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="hidden lg:block absolute -left-16 top-8 w-[420px] h-[420px] pointer-events-none"
        >
          <g fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <circle cx="200" cy="200" r="60" />
            <circle cx="200" cy="200" r="110" />
            <circle cx="200" cy="200" r="160" />
            <circle cx="200" cy="200" r="195" />
            <path d="M200 0V400M0 200H400" />
          </g>
          <g stroke="#ff7a1a" strokeWidth="2" strokeLinecap="round">
            <path d="M188 200H212M200 188V212" />
          </g>
        </svg>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-8 lg:pt-14 lg:pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-12">
            {/* العلامة */}
            <div className="lg:col-span-4 flex flex-col gap-5 sm:col-span-2">
              <FooterLogo />
              <p className="text-[15px] leading-[1.9] text-slate-300 max-w-md">
                شركة هندسية متخصصة في الأعمال المساحية المتكاملة، وصيانة ومعايرة أجهزة الرصد، وتوريد
                الأجهزة المساحية الأصلية ومعدات المعامل في سوهاج وصعيد مصر.
              </p>
              <div className="w-24 h-[3px] bg-survey-orange" aria-hidden="true" />
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold text-white">تابعنا على</span>
                <div className="flex gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      'مرحباً ناشيونال تكنولوجي، أرغب في التواصل معكم بخصوص خدماتكم الهندسية.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="واتساب"
                    className={SOCIAL_BTN}
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="صفحتنا على فيسبوك"
                    className={SOCIAL_BTN}
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 8h2V4h-2.5A3.5 3.5 0 0 0 10 7.5V10H8v4h2v6h4v-6h2.3l.7-4H14V8z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* روابط سريعة + خدماتنا: جنب بعض على الموبايل */}
            <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:contents">
              <div className="lg:col-span-2 flex flex-col gap-4 lg:gap-5">
                <FooterHeading>روابط سريعة</FooterHeading>
                <FooterLinkList links={FOOTER_QUICK_LINKS} go={go} />
              </div>

              <div className="lg:col-span-2 flex flex-col gap-4 lg:gap-5">
                <FooterHeading>خدماتنا</FooterHeading>
                <FooterLinkList links={FOOTER_SERVICE_LINKS} go={go} />
              </div>
            </div>

            {/* تواصل معنا */}
            <div className="lg:col-span-4 sm:col-span-2 flex flex-col gap-5">
              <FooterHeading>تواصل معنا</FooterHeading>

              <div className="flex flex-col gap-4 text-sm leading-relaxed">
                <div className="flex items-start gap-3">
                  <FooterContactIcon>
                    <MapPin className="w-[18px] h-[18px]" />
                  </FooterContactIcon>
                  <span className="pt-1.5">{COMPANY_INFO.fullAddress}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FooterContactIcon>
                    <Phone className="w-[18px] h-[18px]" />
                  </FooterContactIcon>
                  <div className="flex flex-col gap-0.5">
                    <a
                      href={`tel:+${WHATSAPP_NUMBER}`}
                      className="font-mono tabular-nums text-white hover:text-survey-orange-bright transition-colors"
                      dir="ltr"
                    >
                      {COMPANY_INFO.phoneInternational}
                    </a>
                    <a
                      href={`tel:+${WHATSAPP_NUMBER_2}`}
                      className="font-mono tabular-nums text-white hover:text-survey-orange-bright transition-colors"
                      dir="ltr"
                    >
                      {COMPANY_INFO.phoneInternational2}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FooterContactIcon>
                    <Mail className="w-[18px] h-[18px]" />
                  </FooterContactIcon>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-mono text-[13px] hover:text-white transition-colors"
                    dir="ltr"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <FooterContactIcon>
                    <Clock className="w-[18px] h-[18px]" />
                  </FooterContactIcon>
                  <span>{COMPANY_INFO.workingHours}</span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'مرحباً ناشيونال تكنولوجي، أرغب في التواصل معكم بخصوص خدماتكم الهندسية.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-survey-orange hover:bg-orange-700 text-white text-[15px] font-bold transition-colors whitespace-nowrap sm:self-start"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>تحدث معنا عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="relative bg-[#060e1d] border-t border-white/10">
        <div
          aria-hidden="true"
          className="absolute top-[-1px] right-0 h-[5px] w-9 md:h-[calc(100%+1px)] md:w-20 bg-survey-orange"
          style={{ clipPath: 'polygon(35% 0, 100% 0, 100% 100%, 0 100%)' }}
        />
        <div
          aria-hidden="true"
          className="absolute top-[-1px] left-0 h-[5px] w-9 md:h-[calc(100%+1px)] md:w-20 bg-survey-orange"
          style={{ clipPath: 'polygon(0 0, 65% 0, 100% 100%, 0 100%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-6 md:px-24 py-4 md:py-0 md:h-[60px] flex flex-col md:flex-row items-center justify-between gap-1.5 md:gap-4 text-center">
          <p className="text-[13px] text-slate-400 leading-relaxed">
            © {new Date().getFullYear()} ناشيونال تكنولوجي — سوهاج، مصر. جميع الحقوق محفوظة.
          </p>
          <p
            className="font-mono text-[11px] md:text-xs tracking-[0.08em] text-slate-400"
            dir="ltr"
          >
            SOHAG · EGYPT · {COMPANY_INFO.coordinatesDms}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(
        'مرحباً شركة ناشيونال تكنولوجي، أرغب في الاستفسار عن خدمات وأجهزة المساحة.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب على الرقم 01221111469"
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#128C7E] hover:bg-[#0E7266] text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-survey-orange whitespace-nowrap"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold">واتساب مباشر</span>
    </a>
  );
}