import { useState } from 'react';
import { MapPin, Phone, Clock, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  WHATSAPP_NUMBER,
  WHATSAPP_NUMBER_2,
} from '../data/siteData.js';
import { PageHero } from '../components/PageHero.jsx';
import { OpticalCrosshairIcon, WhatsAppIcon } from '../components/SurveyingMotifs.jsx';

const API_URL = import.meta.env.VITE_API_URL;

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  organization: '',
  requestType: 'أعمال رفع وتوقيع مساحي لمشروع',
  location: 'سوهاج',
  details: '',
  website: '', // حقل مخفي ضد السبام، لازم يفضل فاضي
};

export function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validatePhone = (raw) => {
    const cleaned = raw.replace(/[\s\-()]/g, '');
    return /^(\+?20|0)?1[0125][0-9]{8}$/.test(cleaned) || /^\+?[0-9]{9,15}$/.test(cleaned);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (form.fullName.trim().length < 3) {
      setErrorMessage('يرجى إدخال الاسم الثلاثي أو اسم المسؤول بشكل صحيح.');
      return;
    }

    if (!validatePhone(form.phone)) {
      setErrorMessage('يرجى إدخال رقم هاتف مصري أو دولي صحيح (مثال: 01221111469).');
      return;
    }

    if (form.details.trim().length < 10) {
      setErrorMessage('يرجى كتابة نبذة مختصرة عن المشروع أو الجهاز المطلوب (10 أحرف على الأقل).');
      return;
    }

    setSending(true);
    try {
      const res = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          full_name: form.fullName.trim(),
          phone: form.phone.trim(),
          organization: form.organization.trim(),
          request_type: form.requestType,
          location: form.location.trim(),
          details: form.details.trim(),
          website: form.website,
        }),
      });

      if (res.status === 429) {
        setErrorMessage('أرسلت طلبات كثيرة في وقت قصير، حاول مرة أخرى بعد قليل أو راسلنا على واتساب.');
        return;
      }
      if (!res.ok) {
        setErrorMessage('تعذر إرسال الطلب حالياً. يمكنك مراسلتنا مباشرة عبر واتساب.');
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage('تعذر الاتصال بالخادم. تأكد من الإنترنت أو راسلنا عبر واتساب.');
    } finally {
      setSending(false);
    }
  };

  const formattedWhatsAppSummary = `مرحباً ناشيونال تكنولوجي، طلب تواصل من الموقع الإلكتروني:
- الاسم: ${form.fullName}
- الهاتف: ${form.phone}
- الجهة / الشركة: ${form.organization || 'غير محدد'}
- نوع الطلب: ${form.requestType}
- المحافظة / الموقع: ${form.location}
- التفاصيل: ${form.details}`;

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <PageHero
        eyebrow={
          <>
            <span className="text-survey-orange-bright font-bold">تواصل مع ناشيونال تكنولوجي</span>
            <span aria-hidden="true">·</span>
            <span>المقر الرئيسي ومعمل المعايرة بسوهاج</span>
          </>
        }
        title="نسعد بخدمة مشروعاتكم وتلبية طلبات الأجهزة والمعايرة"
        description="تواصل مباشرة مع فريقنا الهندسي عبر الهاتف أو واتساب، أو أرسل طلب عرض سعر رسمي وسيتواصل معك المهندس المختص في أسرع وقت."
      />

      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-bold text-survey-orange mb-1">بيانات الاتصال المباشر</p>
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-navy-900">
                  المقر الرئيسي — سوهاج
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-survey-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-navy-900">العنوان التفصيلي</span>
                    <span className="text-slate-600 leading-relaxed">
                      {COMPANY_INFO.fullAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-survey-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-navy-900">الهاتف والواتساب</span>
                    <div className="flex flex-col gap-0.5">
                      <a
                        href={`tel:+${WHATSAPP_NUMBER}`}
                        className="text-navy-900 hover:text-survey-orange font-mono font-bold tabular-nums transition-colors"
                        dir="ltr"
                      >
                        {COMPANY_INFO.phoneInternational}
                      </a>
                      <a
                        href={`tel:+${WHATSAPP_NUMBER_2}`}
                        className="text-navy-900 hover:text-survey-orange font-mono font-bold tabular-nums transition-colors"
                        dir="ltr"
                      >
                        {COMPANY_INFO.phoneInternational2}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-survey-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-navy-900">البريد الإلكتروني الرسمي</span>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-slate-600 hover:text-navy-900 font-mono text-xs transition-colors"
                      dir="ltr"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-survey-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-navy-900">مواعيد العمل الرسمية</span>
                    <span className="text-slate-600">{COMPANY_INFO.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'مرحباً ناشيونال تكنولوجي، أرغب في التواصل المباشر بخصوص خدماتكم في سوهاج.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>واتساب ({COMPANY_INFO.phoneDisplay})</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'مرحباً ناشيونال تكنولوجي، أرغب في التواصل المباشر بخصوص خدماتكم في سوهاج.',
                    WHATSAPP_NUMBER_2
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>واتساب ({COMPANY_INFO.phoneDisplay2})</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-navy-950 text-white p-6 blueprint-grid-dark relative">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 tabular-nums mb-4">
                <span dir="ltr">{COMPANY_INFO.coordinatesDms}</span>
                <span dir="ltr">SOHAG · EGYPT</span>
              </div>

              <div className="py-5 px-4 rounded-lg border border-slate-800 bg-navy-900/80 flex items-center gap-4">
                <OpticalCrosshairIcon className="w-9 h-9 text-survey-orange-bright shrink-0" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">نقطة ارتكازنا في قلب مدينة سوهاج</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    نستقبلكم في منطقة الشهيد بمدينة سوهاج، أمام مسجد الغياتية.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10">
              <div className="mb-6 space-y-1.5">
                <p className="text-xs font-bold text-survey-orange">نموذج الطلبات وعروض الأسعار</p>
                <h2 className="text-2xl font-extrabold font-heading text-navy-900">
                  أرسل تفاصيل طلبك الهندسي
                </h2>
                <p className="text-sm text-slate-600">
                  سواء كان طلبك مقايسة أعمال مساحية، حجز معايرة لجهاز، شراء معدات، أو التسجيل في
                  التدريب العملي.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold font-heading text-navy-900">
                        تم استلام طلبك بنجاح
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        شكراً لتواصلك مع ناشيونال تكنولوجي يا أستاذ / مهندس{' '}
                        <strong className="text-navy-900">{form.fullName}</strong>. سيقوم المهندس
                        المختص بمراجعة طلبك والتواصل معك على الرقم{' '}
                        <span className="font-mono font-semibold tabular-nums" dir="ltr">
                          {form.phone}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(formattedWhatsAppSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>إرسال نسخة فورية عبر واتساب لتسريع الرد</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm(INITIAL_FORM);
                      }}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      إرسال طلب جديد
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* حقل مخفي ضد السبام: البشر مش بيشوفوه، والبوتات بتملاه */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="contact-website">الموقع</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-navy-900 mb-1.5"
                      >
                        الاسم الكامل *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm bg-slate-50 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold text-navy-900 mb-1.5"
                      >
                        رقم الهاتف / واتساب *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm font-mono tabular-nums text-right bg-slate-50 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-bold text-navy-900 mb-1.5"
                      >
                        اسم الشركة أو المكتب الهندسي (اختياري)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm bg-slate-50 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-location"
                        className="block text-xs font-bold text-navy-900 mb-1.5"
                      >
                        المحافظة / موقع المشروع
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm bg-slate-50 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-bold text-navy-900 mb-1.5"
                    >
                      نوع الخدمة أو الطلب *
                    </label>
                    <select
                      id="contact-type"
                      value={form.requestType}
                      onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm bg-slate-50 focus:bg-white transition-colors"
                    >
                      <option value="أعمال رفع وتوقيع مساحي لمشروع">
                        أعمال رفع وتوقيع مساحي وحساب كميات
                      </option>
                      <option value="صيانة ومعايرة أجهزة مساحية">
                        صيانة ومعايرة أجهزة مساحية وإصدار شهادة
                      </option>
                      <option value="شراء أجهزة مساحية أو معدات معامل التربة">
                        شراء أجهزة مساحية أصلية أو معدات معامل التربة
                      </option>
                      <option value="التسجيل في الدورات التدريبية العملية">
                        التسجيل في الدورات التدريبية العملية للمهندسين والمساحين
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-bold text-navy-900 mb-1.5"
                    >
                      تفاصيل الطلب أو مواصفات المشروع *
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      required
                      maxLength={3000}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-navy-900 focus:outline-none text-sm bg-slate-50 focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={sending}
                      className="px-7 py-3 rounded-lg bg-survey-orange hover:bg-orange-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {sending ? 'جاري الإرسال...' : 'تسجيل وإرسال الطلب الرسمي'}
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        form.details.trim()
                          ? formattedWhatsAppSummary
                          : 'مرحباً ناشيونال تكنولوجي، أرغب في طلب عرض سعر / استشارة فنية.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-navy-900 text-navy-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#128C7E] shrink-0" />
                      <span>أو أرسل مباشرة عبر واتساب</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}