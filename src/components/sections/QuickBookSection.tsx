"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import type {
  BookingInquiry,
  BookingPrefill,
  Locale,
  LocalizedText,
} from "@/types/event";
import {
  DJ_CONFIG,
  QUICK_WHATSAPP_PRESETS,
  SERVICE_PACKAGES,
} from "@/data/mahadev";
import { buildWhatsAppUrl, formatDjInquiryMessage } from "@/lib/whatsapp";

interface QuickBookSectionProps {
  locale: Locale;
  prefill: BookingPrefill | null;
}

const DEFAULT_GUESTS_LABEL: LocalizedText = {
  en: "300 – 500 Guests",
  hi: "300 – 500 मेहमान",
};

function formatGuestsCountLabel(count: number, locale: Locale): string {
  return locale === "hi"
    ? `लगभग ${count.toLocaleString("en-IN")} मेहमान`
    : `~${count.toLocaleString("en-IN")} Guests`;
}

type FormFieldElement =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

function isFormField(target: EventTarget | null): target is FormFieldElement {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
  );
}

/**
 * Dual-Path Booking Hub built for both non-tech-savvy families (zero-typing 1-tap
 * WhatsApp & Call presets) and detailed inquiries (accessible post-interaction form).
 */
export function QuickBookSection({
  locale,
  prefill,
}: QuickBookSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const idPrefix = useId();
  const localeRef = useRef<Locale>(locale);
  localeRef.current = locale;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [eventType, setEventType] = useState(
    SERVICE_PACKAGES[0].title[locale]
  );
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(DEFAULT_GUESTS_LABEL[locale]);
  const [notes, setNotes] = useState("");
  const [prefilledGuestsCount, setPrefilledGuestsCount] = useState<
    number | null
  >(null);
  const [prefilledNotesText, setPrefilledNotesText] =
    useState<LocalizedText | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<Omit<
    BookingInquiry,
    "locale"
  > | null>(null);
  const [copied, setCopied] = useState(false);

  // Keep untouched defaults & planner-prefilled bilingual values synced on EN <-> हिन्दी
  useEffect(() => {
    setEventType((curr) => {
      const matchedPkg = SERVICE_PACKAGES.find(
        (pkg) => pkg.title.en === curr || pkg.title.hi === curr
      );
      return matchedPkg ? matchedPkg.title[locale] : curr;
    });

    setGuests((curr) => {
      if (
        curr === DEFAULT_GUESTS_LABEL.en ||
        curr === DEFAULT_GUESTS_LABEL.hi
      ) {
        return DEFAULT_GUESTS_LABEL[locale];
      }
      if (
        prefilledGuestsCount !== null &&
        (curr === formatGuestsCountLabel(prefilledGuestsCount, "en") ||
          curr === formatGuestsCountLabel(prefilledGuestsCount, "hi"))
      ) {
        return formatGuestsCountLabel(prefilledGuestsCount, locale);
      }
      return curr;
    });

    setNotes((curr) => {
      if (
        prefilledNotesText &&
        (curr === prefilledNotesText.en || curr === prefilledNotesText.hi)
      ) {
        return prefilledNotesText[locale];
      }
      return curr;
    });

    setSubmittedSnapshot((prev) => {
      if (!prev) return prev;
      const matchedPkg = SERVICE_PACKAGES.find(
        (pkg) => pkg.title.en === prev.eventType || pkg.title.hi === prev.eventType
      );
      const nextEventType = matchedPkg ? matchedPkg.title[locale] : prev.eventType;
      let nextGuests = prev.guests;
      if (
        prev.guests === DEFAULT_GUESTS_LABEL.en ||
        prev.guests === DEFAULT_GUESTS_LABEL.hi
      ) {
        nextGuests = DEFAULT_GUESTS_LABEL[locale];
      } else if (
        prefilledGuestsCount !== null &&
        (prev.guests === formatGuestsCountLabel(prefilledGuestsCount, "en") ||
          prev.guests === formatGuestsCountLabel(prefilledGuestsCount, "hi"))
      ) {
        nextGuests = formatGuestsCountLabel(prefilledGuestsCount, locale);
      }
      const nextNotes =
        prefilledNotesText &&
        (prev.notes === prefilledNotesText.en ||
          prev.notes === prefilledNotesText.hi)
          ? prefilledNotesText[locale]
          : prev.notes;
      return {
        ...prev,
        eventType: nextEventType,
        guests: nextGuests,
        notes: nextNotes,
      };
    });
  }, [locale, prefilledGuestsCount, prefilledNotesText]);

  // Apply structured prefill on every monotonic nonce click (including repeat clicks)
  useEffect(() => {
    if (!prefill) return;
    const activeLocale = localeRef.current;
    const pkg =
      SERVICE_PACKAGES.find((p) => p.category === prefill.mode) ??
      SERVICE_PACKAGES[0];
    setEventType(pkg.title[activeLocale]);

    if (typeof prefill.guestsCount === "number") {
      setPrefilledGuestsCount(prefill.guestsCount);
      setGuests(formatGuestsCountLabel(prefill.guestsCount, activeLocale));
    } else {
      setPrefilledGuestsCount(null);
      setGuests(DEFAULT_GUESTS_LABEL[activeLocale]);
    }

    if (prefill.notes) {
      setPrefilledNotesText(prefill.notes);
      setNotes(prefill.notes[activeLocale]);
    } else {
      setPrefilledNotesText(null);
      setNotes("");
    }
    setSubmittedSnapshot(null);
  }, [prefill]);

  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const dirtyState = new WeakMap<
      FormFieldElement,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<FormFieldElement>();
    const announced = new WeakSet<FormFieldElement>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: FormFieldElement | undefined;

    const linkError = (el: FormFieldElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const spokenText = (node: HTMLElement) => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute("aria-label")}: `);
      });
      return (copy.textContent || "").replace(/\s+/g, " ").trim();
    };

    const announceError = (el: FormFieldElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(errorNode);
      }, 500);
    };

    const syncAria = (el: FormFieldElement, announce = false) => {
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    };

    const updateFallbackClasses = (el: FormFieldElement) => {
      if (supportsUserInvalid) return;
      const isValid = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !isValid);
      el.classList.toggle("user-valid-fallback", isValid);
    };

    form
      .querySelectorAll<FormFieldElement>("input, select, textarea")
      .forEach((el) => {
        el.setAttribute("aria-invalid", "false");
      });

    const onBlur = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (state.hasInteracted) updateFallbackClasses(el);
      }
      syncAria(el, true);
    };

    const onInput = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallbackClasses(el);
      }
      if (el.hasAttribute("aria-invalid")) syncAria(el, false);
    };

    const onChange = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallbackClasses(el);
      }
      syncAria(el, true);
    };

    const onInvalid = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallbackClasses(el);
      }
      announced.add(el);
      syncAria(el, false);
    };

    const onReset = () => {
      form
        .querySelectorAll<FormFieldElement>("input, select, textarea")
        .forEach((el) => {
          dirtyState.delete(el);
          flagged.delete(el);
          announced.delete(el);
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          el.setAttribute("aria-invalid", "false");
          linkError(el, false);
        });
      clearTimeout(announceTimer);
      announcer.textContent = "";
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset, true);
    };
  }, []);

  const submittedMessage = submittedSnapshot
    ? formatDjInquiryMessage({ ...submittedSnapshot, locale })
    : null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmittedSnapshot({
      name,
      phone,
      village,
      eventType,
      date,
      guests,
      notes,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const waUrl = submittedMessage
    ? buildWhatsAppUrl(DJ_CONFIG.whatsappNumber, submittedMessage)
    : buildWhatsAppUrl(DJ_CONFIG.whatsappNumber, "Namaste Mahadev DJ Sound!");

  const nameId = `${idPrefix}-name`;
  const nameHintId = `${idPrefix}-name-hint`;
  const nameErrorId = `${idPrefix}-name-error`;

  const phoneId = `${idPrefix}-phone`;
  const phoneHintId = `${idPrefix}-phone-hint`;
  const phoneErrorId = `${idPrefix}-phone-error`;

  const villageId = `${idPrefix}-village`;
  const villageHintId = `${idPrefix}-village-hint`;
  const villageErrorId = `${idPrefix}-village-error`;

  const eventId = `${idPrefix}-event`;
  const dateId = `${idPrefix}-date`;
  const guestsId = `${idPrefix}-guests`;
  const notesId = `${idPrefix}-notes`;

  return (
    <section id="book" className="bg-ivory-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-saffron">
            {locale === "hi" ? "तारीख पक्की करने के 2 आसान तरीके" : "Two Easy Ways to Book"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-velvet-950 sm:text-4xl">
            {locale === "hi"
              ? "सीधे एक टैप में बात करें या नीचे विवरण भरें"
              : "Tap Once to Call / WhatsApp — Or Send Your Event Details"}
          </h2>
        </div>

        {/* PATH 1: Zero-Typing Instant Contact Bar for Less Tech-Savvy Families */}
        <div className="mt-8 rounded-3xl border border-saffron/25 bg-saffron-soft/60 p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-saffron/20 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-saffron">
                {locale === "hi"
                  ? "तरीका 1 · बिना टाइप किए तुरंत संपर्क"
                  : "Option 1 · Zero-Typing Direct Contact"}
              </p>
              <p className="mt-1 text-sm text-velvet-950 sm:text-base">
                {locale === "hi"
                  ? "नीचे किसी भी बटन पर दबाते ही फोन लगेगा या तैयार मैसेज के साथ व्हाट्सएप खुल जाएगा।"
                  : "Tap to call directly or launch a ready-written WhatsApp message for your ceremony."}
              </p>
            </div>

            <a
              href={`tel:${DJ_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-velvet-950 px-6 py-3 text-sm font-semibold text-ivory-50 shadow-card transition hover:bg-saffron sm:text-base"
            >
              <Phone className="h-4 w-4 text-marigold-light" aria-hidden="true" />
              <span>{DJ_CONFIG.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {QUICK_WHATSAPP_PRESETS.map((preset) => (
              <a
                key={preset.id}
                href={buildWhatsAppUrl(
                  DJ_CONFIG.whatsappNumber,
                  preset.message[locale]
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-2xl border border-ivory-200 bg-white p-4 shadow-sm transition hover:border-emerald-600 hover:shadow-card"
              >
                <div>
                  <p className="text-sm font-semibold text-velvet-950 group-hover:text-emerald-700">
                    {preset.label[locale]}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {preset.sublabel[locale]}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white transition group-hover:bg-emerald-500">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* PATH 2: Structured Bilingual Inquiry Form */}
        <div className="mt-8 rounded-3xl border border-ivory-200 bg-white p-6 shadow-elevated sm:p-8">
          <div className="mb-6 border-b border-ivory-100 pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-saffron">
              {locale === "hi"
                ? "तरीका 2 · तारीख व गांव के साथ पूरा विवरण भेजें"
                : "Option 2 · Prepare a Detailed Booking Message"}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              {locale === "hi"
                ? "ऊपर बजट प्लानर से चुना सामान यहाँ अपने आप जुड़ जाता है। सबमिट करते ही व्हाट्सएप मैसेज तैयार हो जाएगा।"
                : "Your Setup Planner selections auto-fill here. Submitting prepares a clean WhatsApp summary you can send or copy."}
            </p>
          </div>

          <div
            ref={announcerRef}
            aria-live="polite"
            className="visually-hidden"
          />

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-3">
              {/* Name */}
              <div>
                <label
                  htmlFor={nameId}
                  className="block text-sm font-semibold text-velvet-950"
                >
                  {locale === "hi" ? "आपका नाम" : "Your Name"}{" "}
                  <span className="text-saffron">*</span>
                </label>
                <span
                  id={nameHintId}
                  className="mt-0.5 mb-1.5 block text-xs text-ink-muted"
                >
                  {locale === "hi"
                    ? "कम से कम 2 अक्षर लिखें"
                    : "Enter your full name"}
                </span>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  pattern="\s*\S.*\S\s*"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-describedby={nameHintId}
                  data-error={nameErrorId}
                  placeholder={
                    locale === "hi" ? "जैसे: सुरेश चौधरी" : "e.g. Suresh Choudhary"
                  }
                  className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                />
                <div id={nameErrorId} className="field-error-msg">
                  <span
                    role="img"
                    aria-label={locale === "hi" ? "त्रुटि" : "Error"}
                  >
                    !
                  </span>
                  <span>
                    {locale === "hi"
                      ? "कृपया अपना नाम लिखें (कम से कम 2 अक्षर)।"
                      : "Please enter your name (at least 2 characters)."}
                  </span>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor={phoneId}
                  className="block text-sm font-semibold text-velvet-950"
                >
                  {locale === "hi" ? "मोबाइल / व्हाट्सएप नंबर" : "Phone / WhatsApp"}{" "}
                  <span className="text-saffron">*</span>
                </label>
                <span
                  id={phoneHintId}
                  className="mt-0.5 mb-1.5 block text-xs text-ink-muted"
                >
                  {locale === "hi"
                    ? "10 अंकों का मोबाइल नंबर लिखें"
                    : "10-digit mobile number (e.g. 98290 00000)"}
                </span>
                <input
                  id={phoneId}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  pattern="\+?[\s\-]*(?:\d[\s\-]*){10,13}"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-describedby={phoneHintId}
                  data-error={phoneErrorId}
                  placeholder="+91 98290 00000"
                  className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                />
                <div id={phoneErrorId} className="field-error-msg">
                  <span
                    role="img"
                    aria-label={locale === "hi" ? "त्रुटि" : "Error"}
                  >
                    !
                  </span>
                  <span>
                    {locale === "hi"
                      ? "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।"
                      : "Enter a valid 10-digit phone number."}
                  </span>
                </div>
              </div>

              {/* Village / City */}
              <div>
                <label
                  htmlFor={villageId}
                  className="block text-sm font-semibold text-velvet-950"
                >
                  {locale === "hi" ? "गांव / शहर का नाम" : "Village / City"}{" "}
                  <span className="text-saffron">*</span>
                </label>
                <span
                  id={villageHintId}
                  className="mt-0.5 mb-1.5 block text-xs text-ink-muted"
                >
                  {locale === "hi"
                    ? "जैसे: भद्राजून, जसोल, बालोतरा, जोधपुर"
                    : "e.g. Bhadrajun, Jasol, Balotra, Jodhpur"}
                </span>
                <input
                  id={villageId}
                  name="village"
                  type="text"
                  required
                  minLength={2}
                  pattern="\s*\S.*\S\s*"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  aria-describedby={villageHintId}
                  data-error={villageErrorId}
                  placeholder={locale === "hi" ? "जसोल / बालोतरा" : "Jasol, Balotra"}
                  className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                />
                <div id={villageErrorId} className="field-error-msg">
                  <span
                    role="img"
                    aria-label={locale === "hi" ? "त्रुटि" : "Error"}
                  >
                    !
                  </span>
                  <span>
                    {locale === "hi"
                      ? "कृपया अपने गांव या शहर का नाम लिखें।"
                      : "Please enter your village or city name."}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {/* Event Type */}
              <div>
                <label
                  htmlFor={eventId}
                  className="block text-sm font-semibold text-velvet-950"
                >
                  {locale === "hi" ? "कार्यक्रम का प्रकार" : "Event Type"}
                </label>
                <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                  {locale === "hi"
                    ? "शादी, बारात, जागरण या कथा चुनें"
                    : "Shadi, Baraat, Jagran, or Satsang"}
                </span>
                <input
                  id={eventId}
                  name="eventType"
                  type="text"
                  list={`${idPrefix}-event-list`}
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink"
                />
                <datalist id={`${idPrefix}-event-list`}>
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.title[locale]} />
                  ))}
                </datalist>
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor={dateId}
                  className="block text-sm font-semibold text-velvet-950"
                >
                  {locale === "hi" ? "कार्यक्रम की तारीख" : "Event Date"}
                </label>
                <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                  {locale === "hi"
                    ? "तय नहीं है तो खाली छोड़ सकते हैं"
                    : "Optional if date is not final yet"}
                </span>
                <input
                  id={dateId}
                  name="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink"
                />
              </div>

              {/* Guests */}
              <div>
                <label
                  htmlFor={guestsId}
                  className="block text-sm font-semibold text-velvet-950"
                >
                  {locale === "hi" ? "अनुमानित मेहमान" : "Estimated Guests"}
                </label>
                <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                  {locale === "hi"
                    ? "सही स्पीकर बॉक्स चुनने में मदद करता है"
                    : "Helps us pack the right speaker count"}
                </span>
                <input
                  id={guestsId}
                  name="guests"
                  type="text"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink"
                />
              </div>
            </div>

            {/* Notes / Planner Auto-fill */}
            <div>
              <label
                htmlFor={notesId}
                className="block text-sm font-semibold text-velvet-950"
              >
                {locale === "hi"
                  ? "सेटअप, समय या अन्य ज़रूरतें"
                  : "Gear Requirements, Timing, or Notes"}
              </label>
              <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                {locale === "hi"
                  ? "ऊपर सेटअप प्लानर से चुना सामान यहाँ जुड़ जाता है"
                  : "Auto-filled when sent from the Packing List & Budget tool above"}
              </span>
              <textarea
                id={notesId}
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  locale === "hi"
                    ? "जैसे: शाम 7 बजे से पूरी रात माताजी जागरण, 4 कॉर्डलेस माइक और जनरेटर..."
                    : "e.g. Baraat pickup at 6 PM + evening sangeet truss with silent generator..."
                }
                className="form-field-input w-full rounded-xl border border-ivory-300 bg-ivory-50/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-ink-muted">
                {DJ_CONFIG.hours[locale]} · {DJ_CONFIG.address[locale]}
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-velvet-950 px-7 py-3 text-sm font-semibold text-ivory-50 shadow-card transition hover:bg-saffron sm:text-base"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "hi"
                    ? "व्हाट्सएप बुकिंग मैसेज तैयार करें"
                    : "Prepare WhatsApp Booking Message"}
                </span>
              </button>
            </div>
          </form>

          {submittedMessage && (
            <div
              role="status"
              className="mt-6 rounded-2xl border border-emerald-600/30 bg-emerald-50/70 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-velvet-950">
                    {locale === "hi"
                      ? "आपका बुकिंग मैसेज तैयार है!"
                      : "Your booking message is ready!"}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {locale === "hi"
                      ? "नीचे हरे बटन पर टैप करके सीधे व्हाट्सएप पर भेज दें।"
                      : "Tap the green button below to open WhatsApp pre-filled, or copy the text."}
                  </p>
                </div>
              </div>

              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-ivory-200 bg-white p-3.5 font-sans text-xs leading-relaxed text-ink">
                {submittedMessage}
              </pre>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === "hi" ? "व्हाट्सएप पर भेजें" : "Send on WhatsApp"}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-velvet-950/20 bg-white px-5 py-2.5 text-sm font-semibold text-velvet-950 transition hover:bg-ivory-50"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{locale === "hi" ? "कॉपी हो गया!" : "Copied!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {locale === "hi" ? "मैसेज कॉपी करें" : "Copy Message"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
