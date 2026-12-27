/* FICHIER GÉNÉRÉ, NE PAS MODIFIER ICI. Source : libs/shared/editorial/editorial.ts. Régénérer : ./scripts/sync-editorial.sh */
/**
 * Calendrier éditorial de Services : règles communes à mu-community (données), à la WebApp Admin (écrans) et au SDK.
 *
 * Une PUBLICATION est un sujet (titre interne, thématique, campagne). Elle porte une VARIANTE par plateforme, avec son
 * texte, ses médias, sa date et son statut à elle. Le workflow reprend docs/reseaux-sociaux/workflow.md.
 * Ce fichier ne dépend de rien : il tourne dans Node, dans Next (Edge compris) et dans le navigateur.
 */

export const EDITORIAL_PLATFORMS = ['LINKEDIN', 'INSTAGRAM', 'X', 'TIKTOK', 'FACEBOOK'] as const;
export type EditorialPlatform = (typeof EDITORIAL_PLATFORMS)[number];

export const EDITORIAL_FORMATS = ['IMAGE', 'CAROUSEL', 'VIDEO', 'ANIMATION', 'DOCUMENT', 'TEXT', 'POLL', 'STORY', 'THREAD', 'LINK'] as const;
export type EditorialFormat = (typeof EDITORIAL_FORMATS)[number];

/** Statuts enregistrés. « En retard » et « À confirmer » n'en font pas partie : ils se déduisent de la date. */
export const EDITORIAL_STATUSES = ['DRAFT', 'TO_COMPLETE', 'TO_VALIDATE', 'READY', 'SCHEDULED', 'PUBLISHED', 'CANCELLED', 'ARCHIVED'] as const;
export type EditorialStatus = (typeof EDITORIAL_STATUSES)[number];

/** Statut affiché : le statut enregistré, ou ce que la date en fait. */
export const EDITORIAL_DISPLAY_STATUSES = [...EDITORIAL_STATUSES, 'LATE', 'TO_CONFIRM'] as const;
export type EditorialDisplayStatus = (typeof EDITORIAL_DISPLAY_STATUSES)[number];

/**
 * Où la date est posée. INTERNAL : seulement dans notre calendrier, quelqu'un doit publier à la main.
 * PLATFORM : la publication est programmée dans l'outil du réseau, elle partira seule.
 */
export const EDITORIAL_SCHEDULE_MODES = ['INTERNAL', 'PLATFORM'] as const;
export type EditorialScheduleMode = (typeof EDITORIAL_SCHEDULE_MODES)[number];

export const PLATFORM_LABELS: Record<EditorialPlatform, string> = { LINKEDIN: 'LinkedIn', INSTAGRAM: 'Instagram', X: 'X', TIKTOK: 'TikTok', FACEBOOK: 'Facebook' };
export const FORMAT_LABELS: Record<EditorialFormat, string> = {
  IMAGE: 'Image', CAROUSEL: 'Carrousel', VIDEO: 'Vidéo', ANIMATION: 'Animation', DOCUMENT: 'Document PDF', TEXT: 'Texte', POLL: 'Sondage', STORY: 'Story', THREAD: 'Fil', LINK: 'Lien',
};
export const STATUS_LABELS: Record<EditorialDisplayStatus, string> = {
  DRAFT: 'Brouillon', TO_COMPLETE: 'À compléter', TO_VALIDATE: 'À valider', READY: 'Prête à publier', SCHEDULED: 'Programmée', PUBLISHED: 'Publiée',
  CANCELLED: 'Annulée', ARCHIVED: 'Archivée', LATE: 'En retard', TO_CONFIRM: 'À confirmer',
};

/** Limites de chaque réseau. `text` compte le texte et les hashtags, tels qu'ils seront collés. */
export const PLATFORM_LIMITS: Record<EditorialPlatform, { text: number; hashtags: number; media: number }> = {
  LINKEDIN: { text: 3000, hashtags: 30, media: 20 },
  INSTAGRAM: { text: 2200, hashtags: 30, media: 20 },
  X: { text: 280, hashtags: 30, media: 4 },
  TIKTOK: { text: 2200, hashtags: 30, media: 35 },
  FACEBOOK: { text: 63206, hashtags: 30, media: 10 },
};

/** Formats proposés par réseau (docs/reseaux-sociaux/referentiels/formats.csv). */
export const PLATFORM_FORMATS: Record<EditorialPlatform, readonly EditorialFormat[]> = {
  LINKEDIN: ['TEXT', 'IMAGE', 'CAROUSEL', 'DOCUMENT', 'VIDEO', 'ANIMATION', 'POLL', 'LINK'],
  INSTAGRAM: ['IMAGE', 'CAROUSEL', 'VIDEO', 'ANIMATION', 'STORY'],
  X: ['TEXT', 'IMAGE', 'VIDEO', 'ANIMATION', 'THREAD', 'POLL', 'LINK'],
  TIKTOK: ['VIDEO', 'ANIMATION', 'CAROUSEL'],
  FACEBOOK: ['TEXT', 'IMAGE', 'CAROUSEL', 'VIDEO', 'ANIMATION', 'STORY', 'POLL', 'LINK'],
};

// ─── Médias ──────────────────────────────────────────────────────────────────────────────────

export const EDITORIAL_MEDIA_KINDS = ['IMAGE', 'VIDEO', 'DOCUMENT'] as const;
export type EditorialMediaKind = (typeof EDITORIAL_MEDIA_KINDS)[number];

/**
 * CONTENT : ce qui est publié, dans l'ordre. COVER : couverture d'une vidéo. PREVIEW : pages d'un document, pour le lire
 * à l'écran sans ouvrir le PDF ; elles ne se publient pas.
 */
export const EDITORIAL_MEDIA_ROLES = ['CONTENT', 'COVER', 'PREVIEW'] as const;
export type EditorialMediaRole = (typeof EDITORIAL_MEDIA_ROLES)[number];

const MB = 1024 * 1024;
export const MEDIA_TYPES: Record<string, { kind: EditorialMediaKind; extension: string; maxBytes: number }> = {
  'image/png': { kind: 'IMAGE', extension: 'png', maxBytes: 20 * MB },
  'image/jpeg': { kind: 'IMAGE', extension: 'jpg', maxBytes: 20 * MB },
  'image/webp': { kind: 'IMAGE', extension: 'webp', maxBytes: 20 * MB },
  'image/gif': { kind: 'IMAGE', extension: 'gif', maxBytes: 20 * MB },
  'video/mp4': { kind: 'VIDEO', extension: 'mp4', maxBytes: 100 * MB },
  'video/quicktime': { kind: 'VIDEO', extension: 'mov', maxBytes: 100 * MB },
  'application/pdf': { kind: 'DOCUMENT', extension: 'pdf', maxBytes: 50 * MB },
};
export const MEDIA_MAX_BYTES = 100 * MB;

/** Type réel d'un fichier, lu dans sa signature : ni l'extension ni le type annoncé par le navigateur ne sont crus. */
export function sniffMediaType(bytes: Uint8Array): string | null {
  if (bytes.length < 12) return null;
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));
  if (ascii(0, 5) === '%PDF-') return 'application/pdf';
  if (bytes[0] === 0x89 && ascii(1, 4) === 'PNG') return 'image/png';
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (ascii(0, 4) === 'GIF8') return 'image/gif';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  if (ascii(4, 8) === 'ftyp') {
    const brand = ascii(8, 12);
    if (brand === 'qt  ') return 'video/quicktime';
    if (/^(isom|iso[2-9]|mp4[12]|avc1|M4V |MSNV|dash)$/.test(brand)) return 'video/mp4';
  }
  return null;
}

// ─── Cycle de vie ────────────────────────────────────────────────────────────────────────────

/**
 * Passages autorisés. Valider (TO_VALIDATE → READY, SCHEDULED ou PUBLISHED) demande le droit de validation. Annulée est un état
 * final : on reprend le sujet en dupliquant. Publiée ne revient en arrière que pour corriger une erreur de saisie.
 */
export const EDITORIAL_TRANSITIONS: Record<EditorialStatus, readonly EditorialStatus[]> = {
  DRAFT: ['TO_COMPLETE', 'TO_VALIDATE', 'CANCELLED', 'ARCHIVED'],
  TO_COMPLETE: ['DRAFT', 'TO_VALIDATE', 'CANCELLED', 'ARCHIVED'],
  TO_VALIDATE: ['READY', 'SCHEDULED', 'PUBLISHED', 'DRAFT', 'TO_COMPLETE', 'CANCELLED', 'ARCHIVED'],
  READY: ['SCHEDULED', 'PUBLISHED', 'TO_VALIDATE', 'TO_COMPLETE', 'DRAFT', 'CANCELLED', 'ARCHIVED'],
  SCHEDULED: ['PUBLISHED', 'READY', 'TO_VALIDATE', 'TO_COMPLETE', 'DRAFT', 'CANCELLED', 'ARCHIVED'],
  PUBLISHED: ['READY', 'ARCHIVED'],
  CANCELLED: ['ARCHIVED'],
  ARCHIVED: [],
};

/** Statuts qui supposent une validation humaine. */
export const VALIDATED_STATUSES: readonly EditorialStatus[] = ['READY', 'SCHEDULED', 'PUBLISHED'];
/** Statuts où plus rien n'est attendu. */
export const CLOSED_STATUSES: readonly EditorialStatus[] = ['PUBLISHED', 'CANCELLED', 'ARCHIVED'];

export const needsValidationRight = (from: EditorialStatus, to: EditorialStatus): boolean => !VALIDATED_STATUSES.includes(from) && VALIDATED_STATUSES.includes(to);

/**
 * Statut à montrer. Une date passée fait passer la publication « En retard » ; si le réseau devait la publier seul, elle est
 * probablement en ligne : « À confirmer » (il manque la date réelle et le lien), sans l'affirmer publiée. La programmation sur
 * le réseau compte quel que soit le statut : corriger un texte ici ne retire rien là-bas (C2382).
 */
export function displayStatus(v: { status: EditorialStatus; plannedAt?: Date | string | null; scheduleMode?: EditorialScheduleMode | null }, now: Date = new Date()): EditorialDisplayStatus {
  if (CLOSED_STATUSES.includes(v.status) || !v.plannedAt) return v.status;
  if (new Date(v.plannedAt).getTime() > now.getTime()) return v.status;
  return v.scheduleMode === 'PLATFORM' ? 'TO_CONFIRM' : 'LATE';
}

// ─── Ce qui manque avant de publier ──────────────────────────────────────────────────────────

export const MISSING_CODES = ['TEXT', 'MEDIA', 'PLACEHOLDER', 'TEXT_TOO_LONG', 'TOO_MANY_HASHTAGS', 'TOO_MANY_MEDIA', 'POLL', 'DATE'] as const;
export type MissingCode = (typeof MISSING_CODES)[number];
export const MISSING_LABELS: Record<MissingCode, string> = {
  TEXT: 'Texte à écrire', MEDIA: 'Visuel ou vidéo à ajouter', PLACEHOLDER: 'Mots entre crochets à remplacer', TEXT_TOO_LONG: 'Texte trop long pour ce réseau',
  TOO_MANY_HASHTAGS: 'Trop de hashtags', TOO_MANY_MEDIA: 'Trop de médias pour ce réseau', POLL: 'Question et réponses du sondage à écrire', DATE: 'Date à choisir',
};

/** « [LIEN] », « [À COMPLÉTER : prénom] », « [...] » : un passage reste à écrire. */
const PLACEHOLDER = /\[[^\]]*\p{Lu}{3}[^\]]*\]|\[(?:…|\.\.\.)/u;
export const hasPlaceholder = (text: string): boolean => PLACEHOLDER.test(text);

export interface CompletenessInput {
  platform: EditorialPlatform;
  format: EditorialFormat;
  text: string;
  hashtags: readonly string[];
  plannedAt?: Date | string | null;
  pollQuestion?: string | null;
  pollOptions?: readonly string[];
  media: readonly { kind: EditorialMediaKind; role: EditorialMediaRole }[];
}

/** Texte tel qu'il se colle dans le réseau : le corps, puis les hashtags. */
export const publishableText = (text: string, hashtags: readonly string[]): string => [text.trim(), hashtags.join(' ')].filter(Boolean).join('\n\n');

/** X compte un lien pour 23 signes et un emoji ou un idéogramme pour 2 ; les autres réseaux comptent les caractères. */
export function textLength(platform: EditorialPlatform, text: string): number {
  if (platform !== 'X') return [...text].length;
  return [...text.replace(/https?:\/\/\S+/g, 'x'.repeat(23))].reduce((n, c) => {
    const code = c.codePointAt(0) ?? 0;
    return n + (code <= 0x10ff || (code >= 0x2000 && code <= 0x201f) || (code >= 0x2032 && code <= 0x2037) ? 1 : 2);
  }, 0);
}

function hasExpectedMedia(v: CompletenessInput): boolean {
  const content = v.media.filter((m) => m.role === 'CONTENT');
  switch (v.format) {
    case 'TEXT': case 'POLL': case 'LINK': case 'THREAD': return true;
    case 'VIDEO': return content.some((m) => m.kind === 'VIDEO');
    case 'DOCUMENT': return content.some((m) => m.kind === 'DOCUMENT');
    case 'CAROUSEL': return content.length >= 2;
    default: return content.length >= 1;
  }
}

/** Liste de ce qui empêche de publier la variante telle quelle ; vide quand tout est prêt. */
export function missingItems(v: CompletenessInput): MissingCode[] {
  const out: MissingCode[] = [];
  const limits = PLATFORM_LIMITS[v.platform];
  const full = publishableText(v.text, v.hashtags);
  if (!v.text.trim() && v.format !== 'STORY') out.push('TEXT');
  if (hasPlaceholder(full)) out.push('PLACEHOLDER');
  if (v.format !== 'THREAD' && textLength(v.platform, full) > limits.text) out.push('TEXT_TOO_LONG');
  if (v.hashtags.length > limits.hashtags) out.push('TOO_MANY_HASHTAGS');
  if (!hasExpectedMedia(v)) out.push('MEDIA');
  if (v.media.filter((m) => m.role === 'CONTENT').length > limits.media) out.push('TOO_MANY_MEDIA');
  if (v.format === 'POLL' && (!v.pollQuestion?.trim() || (v.pollOptions ?? []).filter((o) => o.trim()).length < 2)) out.push('POLL');
  if (!v.plannedAt) out.push('DATE');
  return out;
}

/** Manques qui bloquent la validation et la publication ; une date absente ne bloque que la programmation. */
export const blockingItems = (v: CompletenessInput): MissingCode[] => missingItems(v).filter((m) => m !== 'DATE');

// ─── Hashtags ────────────────────────────────────────────────────────────────────────────────

/** « #PME Achats, #PME » → ['#PME', '#Achats'] : un dièse chacun, sans doublon, ordre conservé. */
export function normalizeHashtags(input: string | readonly string[]): string[] {
  const words = (typeof input === 'string' ? [input] : input).flatMap((s) => s.split(/[\s,;|]+/));
  const seen = new Set<string>();
  const out: string[] = [];
  for (const w of words) {
    const tag = w.replace(/^#+/, '').replace(/[^\p{L}\p{N}_]/gu, '');
    if (!tag || seen.has(tag.toLowerCase())) continue;
    seen.add(tag.toLowerCase());
    out.push(`#${tag}`);
  }
  return out;
}

// ─── Sujets proches (docs/reseaux-sociaux/doublons.md, mêmes seuils que scripts/social-registry.mjs) ─────

export const SIMILARITY_THRESHOLDS = { sameSubject: 0.5, close: 0.3, refreshAfterDays: 180 } as const;
export type SimilarityVerdict = 'IDENTICAL' | 'ADAPTATION' | 'REFRESH' | 'CLOSE';
export const VERDICT_LABELS: Record<SimilarityVerdict, string> = { IDENTICAL: 'Même sujet, même réseau', ADAPTATION: 'Même sujet, autre réseau', REFRESH: 'Sujet déjà traité il y a longtemps', CLOSE: 'Sujet proche' };

const STOPWORDS = new Set(
  `les des une un le la de du et en au aux pour par sur dans avec sans vous votre vos nous notre nos est sont ce cette ces qui que quoi
  pas plus moins tout tous toute toutes son sa ses leur leurs ou mais donc car ni ne se sa il elle ils elles on y a d l s c qu j m t
  être avoir fait faire comme aussi bien très chez entre vers dont où lors après avant même encore déjà ici la là puis chaque`.split(/\s+/),
);

/** Racines des mots utiles : minuscules, sans accent, six premières lettres (« factures » et « facturer » se rejoignent). */
export function stems(text: string): Set<string> {
  const plain = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ');
  return new Set(plain.split(' ').filter((w) => w.length > 2 && !STOPWORDS.has(w)).map((w) => (/^\d+$/.test(w) ? w : w.slice(0, 6))));
}

function dice(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let common = 0;
  for (const x of a) if (b.has(x)) common += 1;
  return (2 * common) / (a.size + b.size);
}

export interface SubjectShape { title: string; angle?: string | null; summary?: string | null; keywords?: readonly string[]; subjectKey?: string | null }

/** 0 : rien en commun, 1 : mêmes mots. Le texte compte pour 60 %, les mots-clés pour 40 % quand les deux en ont. */
export function subjectSimilarity(a: SubjectShape, b: SubjectShape): number {
  const words = (s: SubjectShape) => stems([s.title, s.angle, s.summary].filter(Boolean).join(' '));
  const text = dice(words(a), words(b));
  const ka = stems((a.keywords ?? []).join(' ')), kb = stems((b.keywords ?? []).join(' '));
  return ka.size && kb.size ? 0.6 * text + 0.4 * dice(ka, kb) : text;
}

/** Verdict d'une publication existante face à une candidate ; `null` si les sujets n'ont rien à voir. */
export function similarityVerdict(
  candidate: SubjectShape & { platforms: readonly EditorialPlatform[]; day: Date },
  existing: SubjectShape & { platforms: readonly EditorialPlatform[]; day: Date; published: boolean },
): { verdict: SimilarityVerdict; similarity: number } | null {
  const similarity = subjectSimilarity(candidate, existing);
  const same = (!!candidate.subjectKey && candidate.subjectKey === existing.subjectKey) || similarity >= SIMILARITY_THRESHOLDS.sameSubject;
  if (!same && similarity < SIMILARITY_THRESHOLDS.close) return null;
  if (!same) return { verdict: 'CLOSE', similarity };
  const days = (candidate.day.getTime() - existing.day.getTime()) / 86_400_000;
  if (existing.published && days > SIMILARITY_THRESHOLDS.refreshAfterDays) return { verdict: 'REFRESH', similarity };
  const shared = candidate.platforms.some((p) => existing.platforms.includes(p));
  return { verdict: shared ? 'IDENTICAL' : 'ADAPTATION', similarity };
}

// ─── Heure de Paris ──────────────────────────────────────────────────────────────────────────

/** « 2027-01-07T12:00 » lu à l'heure de Paris → instant exact, heure d'été comprise. `null` si la valeur est illisible. */
export function parisToDate(local: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
  if (!m) return null;
  const wall = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  if (new Date(wall).toISOString().slice(0, 16) !== local) return null; // 31 février, 25 h
  let t = wall;
  for (let i = 0; i < 2; i += 1) t = wall - (Date.parse(`${dateToParis(new Date(t))}:00Z`) - t);
  return new Date(t);
}

/** Instant → « AAAA-MM-JJTHH:MM » à l'heure de Paris. */
export function dateToParis(date: Date): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date).map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
