import { LucideIcon } from 'lucide-react';

export type Language = 'en' | 'mr' | 'hi';

export interface LocalizedString {
  en: string;
  mr: string;
  hi: string;
}

export interface Course {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  duration: LocalizedString;
  features: LocalizedString[];
  icon: LucideIcon;
  color: string;
}

export interface Stat {
  id: number;
  label: LocalizedString;
  value: string;
  suffix?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: LocalizedString;
  text: LocalizedString;
  image: string;
}

export interface Feature {
  title: LocalizedString;
  description: LocalizedString;
  icon: LucideIcon;
}
