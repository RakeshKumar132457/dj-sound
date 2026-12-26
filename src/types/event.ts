export type Locale = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export type EventModeId = "shadi" | "baraat" | "jagran" | "satsang";

export type ServiceCategory = "all" | EventModeId;

export interface StageScene {
  id: EventModeId;
  shortLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  equipmentStamp: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface ServicePackage {
  id: string;
  category: EventModeId;
  title: LocalizedText;
  subtitle: LocalizedText;
  teaser: LocalizedText;
  speakersLabel: LocalizedText;
  micsLabel: LocalizedText;
  lightingLabel: LocalizedText;
  powerLabel: LocalizedText;
  startingPrice: string;
  image: string;
  imageAlt: LocalizedText;
  includes: LocalizedText[];
  idealFor: LocalizedText[];
  setupTime: LocalizedText;
}

export interface RigAddon {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  priceDelta: number;
  defaultFor: EventModeId[];
}

export interface RigEstimateInput {
  eventMode: EventModeId;
  guests: number;
  addonIds: string[];
}

export interface RigPackingSpec {
  micsKit: LocalizedText;
  lightingSummary: LocalizedText;
  powerSummary: LocalizedText;
  coverageSummary: LocalizedText;
  vehicleNote: LocalizedText;
}

export interface RigEstimateOutput {
  watts: number;
  speakerConfig: LocalizedText;
  crewSize: number;
  setupHours: number;
  minPrice: number;
  maxPrice: number;
  eqProfile: number[];
  packing: RigPackingSpec;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
  tag: LocalizedText;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  village: LocalizedText;
  eventType: LocalizedText;
  quote: LocalizedText;
  rating: number;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface QuickWhatsAppPreset {
  id: string;
  label: LocalizedText;
  sublabel: LocalizedText;
  message: LocalizedText;
}

export interface BookingPrefill {
  nonce: number;
  mode: EventModeId;
  guestsCount?: number;
  notes?: LocalizedText;
}

export interface BookingInquiry {
  name: string;
  phone: string;
  village: string;
  eventType: string;
  date: string;
  guests: string;
  notes: string;
  locale: Locale;
}
