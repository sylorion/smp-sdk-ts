// Ex-queries import removed:  statusByServices 
// Ex-queries import removed:  serviceQueries 
import { logger } from './utils/Logger.js';
import { APIClient } from './api/APIClient.js'
import { SMPClient } from './SMPClient.js'
import { Persistence } from './config/Persistence.js';
import { defaultLanguage } from './i18n/languages.js';

// ==========================================
// BUSINESS DOMAIN TYPES
// ==========================================
export * from './types/common/index.js';
export * from './types/catalog/index.js';
export * from './types/accounting/index.js';
export * from './types/organization/index.js';
export * from './types/user/index.js';
export * from './types/communication/index.js';
export * from './types/booking/index.js';
export * from './types/plan/index.js';
export * from './types/review/index.js';
export * from './types/review/format.js';
export * from './types/flow/index.js';
export * from './types/referral/index.js';
export * from './types/capacity/index.js';

// ==========================================
// CORE CLASSES & CONFIG
// ==========================================
export * from './domains/index.js';

export { SMPClient, APIClient };
export { Persistence, defaultLanguage, logger };
export type { SMPClientOptions } from './config/SMPConfig.js';
export * from './types/auth/index.js';

// ==========================================
// PRICING — source de vérité du calcul de prix
// ==========================================
// Recopié depuis libs/shared/pricing du monorepo par scripts/sync-pricing.sh.
// Le frontend doit importer `computePricing` / `computeCartPricing` d'ici plutôt
// que de réimplémenter la formule : c'est ce qui garantit que le montant affiché
// et le montant débité coïncident avec ce que facture le backend.
export * from './pricing/pricing.generated.js';

// ==========================================
// PROFILS DE SERVICE — combinaisons exécutables et métiers
// ==========================================
// Recopié depuis libs/shared/service-profiles du monorepo par scripts/sync-service-profiles.sh.
// `ServiceCombination` verrouille au typage les réglages modalité × facturation × canal ;
// `Service.create` / `Service.update` refusent localement une combinaison non exécutable
// (`ServiceCombinationError`), comme mu-catalog (`SERVICE_COMBINATION_INVALID`).
// `UptakeForm` est déjà exporté par pricing : la liste du catalogue est `ServiceUptakeForm`.
export {
  UPTAKE_FORMS, BILLING_PLANS, SUPPLY_TYPES, SERVICE_KINDS, PROFILE_FAMILIES, RECURRING_BILLING_PLANS, BILLING_PLANS_BY_UPTAKE,
  SERVICE_COMBINATIONS, SERVICE_PROFILES, PROFILE_BY_CODE, PROFILE_CODE_ATTRIBUTE, FAMILY_LABELS,
  UPTAKE_FORM_LABELS, BILLING_PLAN_LABELS, SUPPLY_TYPE_LABELS,
  isServiceCombination, checkServiceCombination, billingPlansForUptake, isCoherentCombination, profileAccepts,
  compatibleProfiles, profileChoices, closestCombination, deriveServiceProfile, kindFromEnums,
  missingProfileAttributes, invalidProfileAttributes, allowedSteps,
} from './service-profiles/service-profiles.generated.js';
export type {
  UptakeForm as ServiceUptakeForm, BillingPlan, SupplyType, ServiceKind, ProfileFamily, StepCapability, AttributeType,
  ProfileAttribute, SuggestedOption, ServiceProfile, BillingPlanFor, ServiceCombination, CombinationIssueCode, CombinationIssue,
  ServiceShape, DerivedProfile,
} from './service-profiles/service-profiles.generated.js';
export { ServiceCombinationError, assertServiceCombination } from './domains/catalog/ServiceController.js';
export type { ServiceCombinationFields } from './domains/catalog/ServiceController.js';
export type { AgentExecutionStatus } from './domains/accounting/OrderController.js';
export type {
  AdminPlatformAnalytics,
  AdminCommerceAnalytics,
  AdminAmountByCurrency,
  AdminDailyPoint,
  AdminRankedEntry,
  AdminStatusCount,
} from './domains/auth/AdminAnalyticsController.js';

// ==========================================
// CALENDRIER ÉDITORIAL — contrat partagé (statuts, règles) et opérations
// ==========================================
// Recopié depuis libs/shared/editorial du monorepo par scripts/sync-editorial.sh. Un espace de noms :
// plusieurs utilitaires (dates, types de fichier) ont des noms trop généraux pour la racine du SDK.
export * as editorial from './editorial/editorial.generated.js';
export type * from './editorial/operations.generated.js';
