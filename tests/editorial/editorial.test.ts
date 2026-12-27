import { describe, expect, it, jest } from '@jest/globals';
import { parse } from 'graphql';
import type { APIClient } from '../../src/api/APIClient.js';
import { EditorialDomain } from '../../src/domains/editorial/index.js';
import { EDITORIAL_FIELDS, EDITORIAL_MUTATIONS, EDITORIAL_QUERIES } from '../../src/editorial/operations.generated.js';

const ACTOR = { userID: 'u1', name: 'Inès', canValidate: false };
function fake(answer: Record<string, unknown>) {
  const query = jest.fn(async (..._a: unknown[]) => answer), mutate = jest.fn(async (..._a: unknown[]) => answer);
  return { query, mutate, editorial: new EditorialDomain({ query, mutate } as unknown as APIClient) };
}

describe('calendrier éditorial', () => {
  it('chaque opération est un document valide, dont le champ de réponse est déclaré', () => {
    for (const [name, text] of Object.entries({ ...EDITORIAL_QUERIES, ...EDITORIAL_MUTATIONS })) {
      const [operation] = parse(text).definitions as unknown as [{ selectionSet: { selections: { name: { value: string } }[] } }];
      expect(operation.selectionSet.selections.map((s) => s.name.value)).toEqual([EDITORIAL_FIELDS[name as keyof typeof EDITORIAL_FIELDS]]);
    }
  });

  it('chaque opération a sa méthode', () => {
    const { editorial } = fake({});
    for (const name of Object.keys(EDITORIAL_FIELDS)) expect(typeof (editorial as unknown as Record<string, unknown>)[name]).toBe('function');
  });

  it('lit : filtre et pagination passés, réponse dépliée', async () => {
    const page = { total: 0, items: [] }, { editorial, query } = fake({ editorialVariants: page });
    await expect(editorial.variants({ platforms: ['LINKEDIN'] }, { skip: 20, take: 10 })).resolves.toBe(page);
    expect(query).toHaveBeenCalledWith(EDITORIAL_QUERIES.variants, { filter: { platforms: ['LINKEDIN'] }, skip: 20, take: 10 });
  });

  it('écrit : l’acteur accompagne chaque écriture, la version est transmise', async () => {
    const { editorial, mutate } = fake({ updateEditorialPublication: { publicationID: 'p1' }, setEditorialStatus: [] });
    await expect(editorial.update(ACTOR, 'p1', 3, { title: 'Titre' })).resolves.toEqual({ publicationID: 'p1' });
    expect(mutate).toHaveBeenLastCalledWith(EDITORIAL_MUTATIONS.update, { actor: ACTOR, id: 'p1', version: 3, input: { title: 'Titre' } });
    await editorial.setStatus(ACTOR, ['v1'], { status: 'PUBLISHED' });
    expect(mutate).toHaveBeenLastCalledWith(EDITORIAL_MUTATIONS.setStatus, { actor: ACTOR, variantIDs: ['v1'], input: { status: 'PUBLISHED' } });
  });

  it('une erreur du service remonte telle quelle', async () => {
    const editorial = new EditorialDomain({ query: async () => { throw new Error('refus'); } } as unknown as APIClient);
    await expect(editorial.overview()).rejects.toThrow('refus');
  });
});
