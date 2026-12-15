import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cze under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryProcedure = defineObject({
  apiName: "MarketEntryProcedure",
  displayName: "Market-Entry Procedure",
  pluralDisplayName: "Market-Entry Procedures",
  description: "A public-sector market-entry procedure for a foreign entity seeking to operate in the Czech Republic, tracked through its compliance phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    foreignEntityName: str(),
    originIso3166: str(),
    currentPhase: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIcoVerificationRecord = defineObject({
  apiName: "IcoVerificationRecord",
  displayName: "IČO Verification Record",
  pluralDisplayName: "IČO Verification Records",
  description: "A record of Czech IČO (Identifikační číslo osob) verification for an entity, including status and source provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    icoNumber: str(),
    verificationStatus: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteObligation = defineObject({
  apiName: "StatuteObligation",
  displayName: "Statute Obligation",
  pluralDisplayName: "Statute Obligations",
  description: "A statutory obligation under Czech or EU law applicable to market-entry entities, sourced from the statute catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    legalBasis: str(),
    complianceDeadline: ts(),
    sourceUrl: str(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureItem = defineObject({
  apiName: "RegionalCultureItem",
  displayName: "Regional Culture Catalog Item",
  pluralDisplayName: "Regional Culture Catalog Items",
  description: "An item in the Czech national regional-culture catalog (dishes, protected products, beverages, crafts, festivals, heritage sites) with cited provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    itemCategory: str(),
    iso3166Code: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry lifecycle, governed by the phase transition rules in the governor module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    enteredAt: ts(),
    exitedAt: ts(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryEntry = defineObject({
  apiName: "ComplianceRegistryEntry",
  displayName: "Compliance Registry Entry",
  pluralDisplayName: "Compliance Registry Entrys",
  description: "An entry in the market-entry compliance registry, linking entities to their obligations, verifications, and phase status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryKey: str(),
    lastUpdated: ts(),
    auditTrailCount: int(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcedureHasPhase = defineLink({
  apiName: "procedureHasPhase",
  one: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureHasIcoVerification = defineLink({
  apiName: "procedureHasIcoVerification",
  one: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "icoVerifications",
      displayName: "icoVerifications",
      pluralDisplayName: "icoVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIcoVerificationRecord,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureHasStatuteObligation = defineLink({
  apiName: "procedureHasStatuteObligation",
  one: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "statuteObligations",
      displayName: "statuteObligations",
      pluralDisplayName: "statuteObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteObligation,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryTracksProcedure = defineLink({
  apiName: "registryEntryTracksProcedure",
  one: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "trackedProcedures",
      displayName: "trackedProcedures",
      pluralDisplayName: "trackedProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureItemBelongsToCountry = defineLink({
  apiName: "cultureItemBelongsToCountry",
  one: {
    object: objRegionalCultureItem,
    metadata: {
      apiName: "relatedProcedures",
      displayName: "relatedProcedures",
      pluralDisplayName: "relatedProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "cultureItem",
      displayName: "cultureItem",
      pluralDisplayName: "cultureItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryProcedure = defineCreateObjectAction({
  objectType: objMarketEntryProcedure,
  apiName: "register-market-entry-procedure",
  displayName: "Register Market-Entry Procedure",
  description: "Creates a new market-entry procedure record for a foreign entity, initializing its phase to intake and logging the registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    foreignEntityName: reqStr(),
    originIso3166: reqStr(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyIcoNumber = defineCreateObjectAction({
  objectType: objIcoVerificationRecord,
  apiName: "verify-ico-number",
  displayName: "Verify IČO Number",
  description: "Initiates or completes an IČO verification by fetching the source URL, recording the retrieval timestamp, and setting the verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    icoNumber: reqStr(),
    verificationStatus: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions the entity to the next phase in the market-entry lifecycle, enforcing the governor's phase-transition rules and recording entry/exit timestamps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillStatuteObligation = defineCreateObjectAction({
  objectType: objStatuteObligation,
  apiName: "fulfill-statute-obligation",
  displayName: "Fulfill Statute Obligation",
  description: "Marks a statutory obligation as fulfilled, recording the fulfillment timestamp and updating the compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    legalBasis: reqStr(),
    complianceDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockRegistryEntry = defineCreateObjectAction({
  objectType: objComplianceRegistryEntry,
  apiName: "lock-registry-entry",
  displayName: "Lock Compliance Registry Entry",
  description: "Locks a registry entry against further mutation, typically after all phases are complete and all obligations are fulfilled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryKey: reqStr(),
    lastUpdated: reqTs(),
    auditTrailCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
