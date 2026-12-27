import type { APIClient } from '../../api/APIClient.js';
import { EDITORIAL_FIELDS, EDITORIAL_MUTATIONS, EDITORIAL_QUERIES } from '../../editorial/operations.generated.js';
import type {
  EditorialActivity, EditorialActor, EditorialCampaign, EditorialCampaignInput, EditorialCount, EditorialCoverage, EditorialImportInput, EditorialMedia, EditorialMediaInput, EditorialPage,
  EditorialPublication, EditorialPublicationInput, EditorialReferences, EditorialSimilar, EditorialStatusInput, EditorialStatusResult, EditorialSyncRun, EditorialVariant, EditorialVariantFilter,
  EditorialVariantInput,
} from '../../editorial/operations.generated.js';
import type { EditorialPlatform } from '../../editorial/editorial.generated.js';

type Query = keyof typeof EDITORIAL_QUERIES;
type Mutation = keyof typeof EDITORIAL_MUTATIONS;

/**
 * Calendrier éditorial des réseaux sociaux (mu-community, module `editorial`).
 *
 * Réservé aux serveurs : chaque opération exige l'en-tête `x-smp-internal-secret`. Le serveur appelant vérifie
 * les droits de la personne et passe son identité dans `actor` ; ne jamais lire `actor` dans une requête reçue.
 *
 *   const editorial = new EditorialDomain(client.httpApiClient.withHeaders({ 'x-smp-internal-secret': secret }));
 */
export class EditorialDomain {
  constructor(private readonly client: APIClient) {}

  private async read<T>(name: Query, variables: Record<string, unknown> = {}): Promise<T> {
    return (await this.client.query<Record<string, T>>(EDITORIAL_QUERIES[name], variables))[EDITORIAL_FIELDS[name]];
  }

  private async write<T>(name: Mutation, variables: Record<string, unknown>): Promise<T> {
    return (await this.client.mutate<Record<string, T>>(EDITORIAL_MUTATIONS[name], variables))[EDITORIAL_FIELDS[name]];
  }

  // ── Lecture ────────────────────────────────────────────────────────────────
  /** Publications par plateforme, dans l'ordre du calendrier. */
  variants(filter: EditorialVariantFilter = {}, page: { skip?: number; take?: number } = {}) { return this.read<EditorialPage<EditorialVariant>>('variants', { filter, ...page }); }
  publications(page: { skip?: number; take?: number } = {}) { return this.read<EditorialPage<EditorialPublication>>('publications', page); }
  publication(id: string) { return this.read<EditorialPublication>('publication', { id }); }
  /** Nombre de publications par plateforme et par statut affiché. */
  overview() { return this.read<EditorialCount[]>('overview'); }
  references() { return this.read<EditorialReferences>('references'); }
  activity(options: { publicationID?: string; take?: number } = {}) { return this.read<EditorialActivity[]>('activity', options); }
  /** Sujets proches déjà traités, à consulter avant d'en créer un. */
  similar(input: EditorialPublicationInput, platforms: EditorialPlatform[], excludeID?: string) { return this.read<EditorialSimilar[]>('similar', { input, platforms, excludeID }); }
  coverage() { return this.read<EditorialCoverage[]>('coverage'); }
  media(id: string) { return this.read<EditorialMedia>('media', { id }); }
  mediaByHash(hashes: string[]) { return this.read<EditorialMedia[]>('mediaByHash', { hashes }); }
  mediaList(options: { unusedOnly?: boolean; skip?: number; take?: number } = {}) { return this.read<EditorialPage<EditorialMedia>>('mediaList', options); }
  syncRuns() { return this.read<EditorialSyncRun[]>('syncRuns'); }

  // ── Écriture ───────────────────────────────────────────────────────────────
  create(actor: EditorialActor, input: EditorialPublicationInput, variants: EditorialVariantInput[]) { return this.write<EditorialPublication>('create', { actor, input, variants }); }
  /** `version` : celle qui a été lue. Refus si la publication a changé entre-temps. */
  update(actor: EditorialActor, id: string, version: number, input: EditorialPublicationInput) { return this.write<EditorialPublication>('update', { actor, id, version, input }); }
  /** Crée la déclinaison d'une plateforme, ou la modifie si `version` est donnée. */
  saveVariant(actor: EditorialActor, publicationID: string, input: EditorialVariantInput, version?: number) { return this.write<EditorialPublication>('saveVariant', { actor, publicationID, version, input }); }
  /** Chaque déclinaison réussit ou échoue séparément : lire `ok` ligne par ligne. */
  setStatus(actor: EditorialActor, variantIDs: string[], input: EditorialStatusInput) { return this.write<EditorialStatusResult[]>('setStatus', { actor, variantIDs, input }); }
  restore(actor: EditorialActor, variantID: string) { return this.write<EditorialVariant>('restore', { actor, variantID }); }
  duplicate(actor: EditorialActor, id: string) { return this.write<EditorialPublication>('duplicate', { actor, id }); }
  saveCampaign(actor: EditorialActor, input: EditorialCampaignInput) { return this.write<EditorialCampaign>('saveCampaign', { actor, input }); }
  /** Enregistre un fichier déjà déposé sur le stockage : aucun octet ne passe par GraphQL. */
  registerMedia(actor: EditorialActor, input: EditorialMediaInput) { return this.write<EditorialMedia>('registerMedia', { actor, input }); }
  /** Rend les clés à effacer du stockage. Refus si le fichier est utilisé. */
  deleteMedia(actor: EditorialActor, id: string) { return this.write<{ storageKeys: string[] }>('deleteMedia', { actor, id }); }
  /** Idempotent : relancé avec le même contenu, il ne change rien. */
  import(actor: EditorialActor, input: EditorialImportInput) { return this.write<EditorialSyncRun>('import', { actor, input }); }
}
