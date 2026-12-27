/* FICHIER GÉNÉRÉ, NE PAS MODIFIER ICI. Source : libs/shared/editorial/operations.ts. Régénérer : ./scripts/sync-editorial.sh */
/** Opérations GraphQL du calendrier éditorial et formes de leurs réponses. Réservées aux serveurs (secret interne). */
import type {
  EditorialDisplayStatus, EditorialFormat, EditorialMediaKind, EditorialMediaRole, EditorialPlatform, EditorialScheduleMode, EditorialStatus, MissingCode, SimilarityVerdict,
} from './editorial.generated.js';

export type EditorialTermKind = 'RUBRIC' | 'DOMAIN' | 'SCOPE' | 'FEATURE' | 'AUDIENCE' | 'OBJECTIVE';
export interface EditorialActor { userID: string; name: string; canValidate: boolean }

export interface EditorialTerm { kind: EditorialTermKind; code: string; label: string; description?: string | null; color?: string | null; parentCode?: string | null; state?: string | null; active: boolean }
export interface EditorialCampaign { code: string; label: string; description?: string | null; objective?: string | null; startsOn?: string | null; endsOn?: string | null; active: boolean }
export interface EditorialReferences { terms: EditorialTerm[]; campaigns: EditorialCampaign[] }

export interface EditorialMedia {
  mediaID: string; sha256: string; storageKey: string; thumbnailKey?: string | null; kind: EditorialMediaKind; contentType: string; sizeBytes: number;
  width?: number | null; height?: number | null; name: string; createdBy?: string | null; createdAt: string; useCount: number;
}
export interface EditorialVariantMedia { role: EditorialMediaRole; position: number; media: EditorialMedia }

export interface EditorialPublicationSummary {
  publicationID: string; title: string; rubric?: string | null; campaignCode?: string | null; feature?: string | null; scope?: string | null; audience?: string | null;
}
export interface EditorialVariant {
  variantID: string; publicationID: string; externalRef?: string | null; platform: EditorialPlatform; format: EditorialFormat; ratio?: string | null;
  status: EditorialStatus; displayStatus: EditorialDisplayStatus; missing: MissingCode[]; headline?: string | null; text: string; hashtags: string[];
  callToAction?: string | null; firstComment?: string | null; altText?: string | null; pollQuestion?: string | null; pollOptions: string[]; instructions?: string | null;
  plannedAt?: string | null; scheduleMode?: EditorialScheduleMode | null; ownerEmail?: string | null; ownerName?: string | null; validatedBy?: string | null; validatedAt?: string | null;
  publishedAt?: string | null; publishedBy?: string | null; permalink?: string | null; version: number; updatedAt: string; media: EditorialVariantMedia[]; publication: EditorialPublicationSummary;
}
export interface EditorialPublication extends EditorialPublicationSummary {
  angle?: string | null; summary?: string | null; subjectKey?: string | null; domain?: string | null; objective?: string | null; keywords: string[]; instructions?: string | null;
  origin: 'REPOSITORY' | 'ADMIN'; version: number; createdBy?: string | null; createdAt: string; updatedAt: string; variants: EditorialVariant[];
}
export interface EditorialPage<T> { items: T[]; total: number }
export interface EditorialActivity { activityID: string; publicationID?: string | null; variantID?: string | null; actorName: string; action: string; details?: string | null; createdAt: string }
export interface EditorialCount { platform: EditorialPlatform; status: EditorialDisplayStatus; count: number }
export interface EditorialSimilar { publicationID: string; title: string; verdict: SimilarityVerdict; similarity: number; platforms: EditorialPlatform[]; day: string }
export interface EditorialCoverage { kind: EditorialTermKind; code: string; label: string; state?: string | null; publications: number; lastAt?: string | null; nextAt?: string | null; crowded: boolean }
export interface EditorialStatusResult { variantID: string; ok: boolean; code?: string | null; message?: string | null; variant?: EditorialVariant | null }
export interface EditorialSyncRun { runID: string; source: string; created: number; updated: number; unchanged: number; conflicts: string; actorName: string; updatedAt: string }
export interface EditorialSyncConflict { ref: string; field: string; repository: unknown; admin: unknown }

export interface EditorialVariantFilter {
  platforms?: EditorialPlatform[]; statuses?: EditorialDisplayStatus[]; rubrics?: string[]; campaignCode?: string; ownerEmail?: string; search?: string; from?: string; to?: string; undated?: boolean; newestFirst?: boolean;
}
export interface EditorialVariantInput {
  platform: EditorialPlatform; format: EditorialFormat; ratio?: string | null; headline?: string | null; text: string; hashtags: string[]; callToAction?: string | null; firstComment?: string | null;
  altText?: string | null; pollQuestion?: string | null; pollOptions?: string[]; instructions?: string | null; plannedAt?: string | null; ownerEmail?: string | null; ownerName?: string | null;
  media: { sha256: string; role: EditorialMediaRole }[];
}
export interface EditorialPublicationInput {
  title: string; angle?: string | null; summary?: string | null; subjectKey?: string | null; rubric?: string | null; domain?: string | null; scope?: string | null; feature?: string | null;
  audience?: string | null; objective?: string | null; keywords?: string[]; campaignCode?: string | null; instructions?: string | null;
}
export interface EditorialStatusInput { status: EditorialStatus; plannedAt?: string | null; scheduleMode?: EditorialScheduleMode | null; publishedAt?: string | null; permalink?: string | null; note?: string | null }
export interface EditorialCampaignInput { code: string; label: string; description?: string | null; objective?: string | null; startsOn?: string | null; endsOn?: string | null; active?: boolean }
export interface EditorialMediaInput { sha256: string; storageKey: string; thumbnailKey?: string | null; contentType: string; sizeBytes: number; width?: number | null; height?: number | null; name: string }
export interface EditorialImportVariantInput extends EditorialVariantInput {
  externalRef: string; status: EditorialStatus; scheduleMode?: EditorialScheduleMode | null; validatedBy?: string | null; validatedAt?: string | null; publishedAt?: string | null; publishedBy?: string | null; permalink?: string | null;
}
export interface EditorialImportPublicationInput extends EditorialPublicationInput { externalKey: string; variants: EditorialImportVariantInput[] }
export interface EditorialImportInput { runID: string; source: string; terms?: EditorialTerm[]; campaigns?: EditorialCampaignInput[]; publications: EditorialImportPublicationInput[] }

const MEDIA = 'mediaID sha256 storageKey thumbnailKey kind contentType sizeBytes width height name createdBy createdAt useCount';
const SUMMARY = 'publicationID title rubric campaignCode feature scope audience';
const VARIANT = `variantID publicationID externalRef platform format ratio status displayStatus missing headline text hashtags callToAction firstComment altText pollQuestion pollOptions
  instructions plannedAt scheduleMode ownerEmail ownerName validatedBy validatedAt publishedAt publishedBy permalink version updatedAt
  media { role position media { ${MEDIA} } } publication { ${SUMMARY} }`;
const PUBLICATION = `${SUMMARY} angle summary subjectKey domain objective keywords instructions origin version createdBy createdAt updatedAt variants { ${VARIANT} }`;
const CAMPAIGN = 'code label description objective startsOn endsOn active';
const RUN = 'runID source created updated unchanged conflicts actorName updatedAt';

export const EDITORIAL_QUERIES = {
  variants: `query EditorialVariants($filter: EditorialVariantFilter, $skip: Int, $take: Int) { editorialVariants(filter: $filter, skip: $skip, take: $take) { total items { ${VARIANT} } } }`,
  publications: `query EditorialPublications($skip: Int, $take: Int) { editorialPublications(skip: $skip, take: $take) { total items { ${PUBLICATION} } } }`,
  publication: `query EditorialPublication($id: ID!) { editorialPublication(id: $id) { ${PUBLICATION} } }`,
  overview: 'query EditorialOverview { editorialOverview { platform status count } }',
  references: `query EditorialReferences { editorialReferences { terms { kind code label description color parentCode state active } campaigns { ${CAMPAIGN} } } }`,
  activity: 'query EditorialActivities($publicationID: ID, $take: Int) { editorialActivity(publicationID: $publicationID, take: $take) { activityID publicationID variantID actorName action details createdAt } }',
  similar: `query EditorialSimilarSubjects($input: EditorialPublicationInput!, $platforms: [EditorialPlatform!]!, $excludeID: ID) {
    editorialSimilar(input: $input, platforms: $platforms, excludeID: $excludeID) { publicationID title verdict similarity platforms day } }`,
  coverage: 'query EditorialCoverages { editorialCoverage { kind code label state publications lastAt nextAt crowded } }',
  media: `query EditorialMediaOne($id: ID!) { editorialMedia(id: $id) { ${MEDIA} } }`,
  mediaByHash: `query EditorialMediaByHash($hashes: [String!]!) { editorialMediaByHash(hashes: $hashes) { ${MEDIA} } }`,
  mediaList: `query EditorialMediaLibrary($unusedOnly: Boolean, $skip: Int, $take: Int) { editorialMediaList(unusedOnly: $unusedOnly, skip: $skip, take: $take) { total items { ${MEDIA} } } }`,
  syncRuns: `query EditorialSyncRuns { editorialSyncRuns { ${RUN} } }`,
} as const;

export const EDITORIAL_MUTATIONS = {
  create: `mutation CreateEditorialPublication($actor: EditorialActorInput!, $input: EditorialPublicationInput!, $variants: [EditorialVariantInput!]!) {
    createEditorialPublication(actor: $actor, input: $input, variants: $variants) { ${PUBLICATION} } }`,
  update: `mutation UpdateEditorialPublication($actor: EditorialActorInput!, $id: ID!, $version: Int!, $input: EditorialPublicationInput!) {
    updateEditorialPublication(actor: $actor, id: $id, version: $version, input: $input) { ${PUBLICATION} } }`,
  saveVariant: `mutation SaveEditorialVariant($actor: EditorialActorInput!, $publicationID: ID!, $version: Int, $input: EditorialVariantInput!) {
    saveEditorialVariant(actor: $actor, publicationID: $publicationID, version: $version, input: $input) { ${PUBLICATION} } }`,
  setStatus: `mutation SetEditorialStatus($actor: EditorialActorInput!, $variantIDs: [ID!]!, $input: EditorialStatusInput!) {
    setEditorialStatus(actor: $actor, variantIDs: $variantIDs, input: $input) { variantID ok code message variant { ${VARIANT} } } }`,
  restore: `mutation RestoreEditorialVariant($actor: EditorialActorInput!, $variantID: ID!) { restoreEditorialVariant(actor: $actor, variantID: $variantID) { ${VARIANT} } }`,
  duplicate: `mutation DuplicateEditorialPublication($actor: EditorialActorInput!, $id: ID!) { duplicateEditorialPublication(actor: $actor, id: $id) { ${PUBLICATION} } }`,
  saveCampaign: `mutation SaveEditorialCampaign($actor: EditorialActorInput!, $input: EditorialCampaignInput!) { saveEditorialCampaign(actor: $actor, input: $input) { ${CAMPAIGN} } }`,
  registerMedia: `mutation RegisterEditorialMedia($actor: EditorialActorInput!, $input: EditorialMediaInput!) { registerEditorialMedia(actor: $actor, input: $input) { ${MEDIA} } }`,
  deleteMedia: 'mutation DeleteEditorialMedia($actor: EditorialActorInput!, $id: ID!) { deleteEditorialMedia(actor: $actor, id: $id) { storageKeys } }',
  import: `mutation ImportEditorialPublications($actor: EditorialActorInput!, $input: EditorialImportInput!) { importEditorialPublications(actor: $actor, input: $input) { ${RUN} } }`,
} as const;

/** Champ de réponse de chaque opération. */
export const EDITORIAL_FIELDS = {
  variants: 'editorialVariants', publications: 'editorialPublications', publication: 'editorialPublication', overview: 'editorialOverview', references: 'editorialReferences',
  activity: 'editorialActivity', similar: 'editorialSimilar', coverage: 'editorialCoverage', media: 'editorialMedia', mediaByHash: 'editorialMediaByHash', mediaList: 'editorialMediaList',
  syncRuns: 'editorialSyncRuns', create: 'createEditorialPublication', update: 'updateEditorialPublication', saveVariant: 'saveEditorialVariant', setStatus: 'setEditorialStatus',
  restore: 'restoreEditorialVariant', duplicate: 'duplicateEditorialPublication', saveCampaign: 'saveEditorialCampaign', registerMedia: 'registerEditorialMedia', deleteMedia: 'deleteEditorialMedia',
  import: 'importEditorialPublications',
} as const satisfies Record<keyof typeof EDITORIAL_QUERIES | keyof typeof EDITORIAL_MUTATIONS, string>;
