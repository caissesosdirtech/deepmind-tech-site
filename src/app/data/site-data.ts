// Données « structurelles » du site : coordonnées, liens, icônes, couleurs, logos.
// Les TEXTES (français et anglais) sont dans src/app/i18n/fr.ts et src/app/i18n/en.ts.
// L'ordre des listes ci-dessous doit correspondre à l'ordre des listes de textes.

export const CONTACT = {
  phone: '+221 77 547 00 87',
  phoneHref: 'tel:+221775470087',
  whatsapp: 'https://wa.me/221775470087',
  email: 'deepmindtechnologie@gmail.com',
};

/** Ancres des rubriques du menu (les libellés sont dans i18n : nav.links). */
export const NAV_ANCHORS = ['accueil', 'apropos', 'services', 'formations', 'realisations', 'contact'];

/** Chiffres clés : valeurs réelles uniquement (libellés dans i18n : stats). */
export const STATS: { value: number; suffix: string; prefix?: string }[] = [
  { value: 10, suffix: '', prefix: '+' },
  { value: 7, suffix: '' },
  { value: 4, suffix: '' },
];

export type IconName =
  | 'globe' | 'mobile' | 'code' | 'cloud' | 'support' | 'bulb' | 'design' | 'rocket'
  | 'shield' | 'link' | 'handshake' | 'chart' | 'media' | 'school' | 'wrench' | 'doc'
  | 'paw' | 'food' | 'spark';

/** Icônes des 7 services (textes dans i18n : services.items). */
export const SERVICE_ICONS: IconName[] = ['globe', 'mobile', 'code', 'cloud', 'support', 'media', 'school'];

/** Icônes des 4 formations (textes dans i18n : formations.items). */
export const FORMATION_ICONS: IconName[] = ['globe', 'wrench', 'doc', 'code'];

/**
 * Calendrier des formations. Ajoutez une ligne par session, par exemple :
 *   { module: 2, start: '2027-01-06', end: '2027-01-10', place: { fr: 'Thiès', en: 'Thiès' }, seats: 12 },
 * module : 0 = Initiation aux TIC, 1 = Maintenance informatique, 2 = Bureautique, 3 = Développement web.
 * Dates au format AAAA-MM-JJ. Les sessions passées disparaissent automatiquement.
 * Liste vide = le site affiche « Dates communiquées sur demande ».
 */
/**
 * Pages « programme » des 4 formations (même ordre que FORMATION_ICONS et i18n training.items).
 * slug : adresse de la page (ex. deepmindtech.netlify.app/#formation-web).
 * duration / price : laissez vide ('') pour masquer la ligne.
 *   Exemple : duration: { fr: '20 heures (5 jours)', en: '20 hours (5 days)' }
 */
export const COURSES = [
  { slug: 'formation-tic', duration: { fr: '', en: '' }, price: { fr: '', en: '' } },
  { slug: 'formation-maintenance', duration: { fr: '', en: '' }, price: { fr: '', en: '' } },
  { slug: 'formation-bureautique', duration: { fr: '', en: '' }, price: { fr: '', en: '' } },
  { slug: 'formation-web', duration: { fr: '', en: '' }, price: { fr: '', en: '' } },
];

export interface TrainingSession { module: number; start: string; end?: string; place: { fr: string; en: string }; seats?: number; }
export const TRAINING_SESSIONS: TrainingSession[] = [];

export interface Project {
  name: string; host: string; url: string;
  /** Logo ou capture du client (fichier dans public/logos/). Facultatif. */
  logo?: string;
  /** true : l'image remplit toute la fenêtre (capture d'écran du site) au lieu d'un logo centré. */
  cover?: boolean;
  /** Couleurs de la vignette : fond de carte, écran, texte, tuiles */
  bg: string; screen: string; ink: string; tile: string;
}

/** Réalisations (textes dans i18n : projects.items, même ordre). */
export const PROJECTS: Project[] = [
  { name: 'Fast & Delicious', host: 'menu-concession5.com', url: 'https://menu-concession5.com/', bg: '#FFF1E3', screen: '#073A22', ink: '#FFFFFF', tile: '#14583A', logo: 'logos/fast-delicious.png' },
  { name: 'Parcelles Véto', host: 'parcellesveto-thies.vet', url: 'https://parcellesveto-thies.vet/accounts/login/?next=/', bg: '#E3F5EE', screen: '#0A5A46', ink: '#FFFFFF', tile: '#13785D', logo: 'logos/parcelles-veto-site.jpg', cover: true },
  { name: 'Declic-Innov Technologies', host: 'declicinnov.com', url: 'https://www.declicinnov.com', bg: '#E1F4EF', screen: '#05162A', ink: '#FFFFFF', tile: '#14324F', logo: 'logos/declic-innov.png' },
];

/** « Ils nous ont fait confiance » (sous-titres dans i18n : clients.subs, même ordre). */
export interface Client { name: string; host: string; url: string; color: string; icon: IconName; logo?: string; }

export const CLIENTS: Client[] = [
  { name: 'Fast & Delicious', host: 'menu-concession5.com', url: 'https://menu-concession5.com/', color: '#073A22', icon: 'food', logo: 'logos/fast-delicious.png' },
  { name: 'Parcelles Véto', host: 'parcellesveto-thies.vet', url: 'https://parcellesveto-thies.vet/accounts/login/?next=/', color: '#0A5A46', icon: 'paw', logo: 'logos/parcelles-veto.png' },
  { name: 'Declic-Innov', host: 'declicinnov.com', url: 'https://www.declicinnov.com', color: '#0B7A6B', icon: 'spark', logo: 'logos/declic-innov.png' },
];

/**
 * Témoignages (textes dans i18n : testimonials.items, même ordre).
 *
 * ⚠️ Ces textes sont des PROPOSITIONS rédigées pour vos clients.
 * Envoyez-les à chaque client et publiez-les seulement après son accord :
 *   - passez `validated` à true ;
 *   - indiquez le nom et la fonction de la personne dans `author` / `role` (facultatif).
 * Tant que `validated` vaut false, le témoignage n'apparaît PAS sur le site en ligne
 * (il reste visible uniquement en local, avec la mention « Brouillon »).
 */
export interface Testimonial {
  client: string; url: string; logo?: string; color: string;
  validated: boolean; author?: string; role?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  { client: 'Declic-Innov Technologies', url: 'https://www.declicinnov.com', logo: 'logos/declic-innov.png', color: '#0B7A6B', validated: true, author: '', role: '' },
  { client: 'Parcelles Véto', url: 'https://parcellesveto-thies.vet/accounts/login/?next=/', logo: 'logos/parcelles-veto.png', color: '#0A5A46', validated: true, author: '', role: '' },
  { client: 'Fast & Delicious', url: 'https://menu-concession5.com/', logo: 'logos/fast-delicious.png', color: '#073A22', validated: true, author: '', role: '' },
];

/** Affiche aussi les témoignages non validés (avec la mention « Brouillon »). Laissez à false en production. */
export const SHOW_DRAFT_TESTIMONIALS = false;
