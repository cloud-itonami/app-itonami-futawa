import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMotoBuildCell = defineObject({
  apiName: "MotoBuildCell",
  displayName: "Motorcycle Build Cell",
  pluralDisplayName: "Motorcycle Build Cells",
  description: "A manufacturing cell representing a discrete assembly stage in the motorcycle production pipeline, from frame welding through final assembly and dyno/road testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellName: str(),
    cellSequence: int(),
    isOperational: bool(),
    lastCalibration: ts(),
    throughputRate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationLexicon = defineObject({
  apiName: "AttestationLexicon",
  displayName: "Attestation Lexicon",
  pluralDisplayName: "Attestation Lexicons",
  description: "A lexicon entry that defines and validates a specific attestation type (engine, frame, paint, electrical, vehicle lot) used in the manufacturing quality assurance process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconName: str(),
    wireSchemaVersion: str(),
    isWireMirrored: bool(),
    lastValidated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsCatalogEntry = defineObject({
  apiName: "PartsCatalogEntry",
  displayName: "Parts Catalog Entry",
  pluralDisplayName: "Parts Catalog Entrys",
  description: "A catalog entry for a motorcycle component or subassembly, tracking provenance, specifications, and supply chain status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    partDescription: str(),
    unitWeightKg: dbl(),
    isCataloged: bool(),
    catalogedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceBinder = defineObject({
  apiName: "ProvenanceBinder",
  displayName: "Provenance Binder",
  pluralDisplayName: "Provenance Binders",
  description: "A sealed provenance record that binds attestation lexicons, parts catalog entries, and build cell outputs into a verifiable chain of custody for a manufactured motorcycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    binderDigest: str(),
    isSealed: bool(),
    sealedAt: ts(),
    chainLength: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenMobilityReview = defineObject({
  apiName: "SilenMobilityReview",
  displayName: "Silen Mobility Review",
  pluralDisplayName: "Silen Mobility Reviews",
  description: "A governance review record for adherent personal mobility compliance, evaluating whether a motorcycle design meets Tier-B regulatory and safety standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewStatus: str(),
    reviewerId: str(),
    complianceScore: dbl(),
    isApproved: bool(),
    reviewedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleLot = defineObject({
  apiName: "VehicleLot",
  displayName: "Vehicle Lot",
  pluralDisplayName: "Vehicle Lots",
  description: "A production lot of motorcycles that have completed manufacturing, passed attestation, and are eligible for release to distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotNumber: str(),
    unitCount: int(),
    isReleased: bool(),
    releasedAt: ts(),
    displacementCc: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellProducesAttestation = defineLink({
  apiName: "cellProducesAttestation",
  one: {
    object: objMotoBuildCell,
    metadata: {
      apiName: "producedAttestations",
      displayName: "producedAttestations",
      pluralDisplayName: "producedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationLexicon,
    metadata: {
      apiName: "producingCells",
      displayName: "producingCells",
      pluralDisplayName: "producingCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBinderBindsLexicon = defineLink({
  apiName: "binderBindsLexicon",
  one: {
    object: objProvenanceBinder,
    metadata: {
      apiName: "boundLexicons",
      displayName: "boundLexicons",
      pluralDisplayName: "boundLexicons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationLexicon,
    metadata: {
      apiName: "bindingBinder",
      displayName: "bindingBinder",
      pluralDisplayName: "bindingBinder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBinderBindsPart = defineLink({
  apiName: "binderBindsPart",
  one: {
    object: objProvenanceBinder,
    metadata: {
      apiName: "boundParts",
      displayName: "boundParts",
      pluralDisplayName: "boundParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsCatalogEntry,
    metadata: {
      apiName: "bindingBinder",
      displayName: "bindingBinder",
      pluralDisplayName: "bindingBinder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversLot = defineLink({
  apiName: "reviewCoversLot",
  one: {
    object: objSilenMobilityReview,
    metadata: {
      apiName: "coveredLots",
      displayName: "coveredLots",
      pluralDisplayName: "coveredLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleLot,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotContainsParts = defineLink({
  apiName: "lotContainsParts",
  one: {
    object: objVehicleLot,
    metadata: {
      apiName: "containedParts",
      displayName: "containedParts",
      pluralDisplayName: "containedParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsCatalogEntry,
    metadata: {
      apiName: "containingLot",
      displayName: "containingLot",
      pluralDisplayName: "containingLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "futawaMotoManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "futawaMotoManufacturingGovernedRecords",
      displayName: "futawaMotoManufacturingGovernedRecords",
      pluralDisplayName: "futawaMotoManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotoBuildCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "futawaMotoManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "futawaMotoManufacturingDomainItems",
      displayName: "futawaMotoManufacturingDomainItems",
      pluralDisplayName: "futawaMotoManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotoBuildCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBuildCell = defineCreateObjectAction({
  objectType: objMotoBuildCell,
  apiName: "register-build-cell",
  displayName: "Register Build Cell",
  description: "Registers a new manufacturing cell in the production pipeline with calibration and throughput parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellName: reqStr(),
    cellSequence: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogNewPart = defineCreateObjectAction({
  objectType: objPartsCatalogEntry,
  apiName: "catalog-new-part",
  displayName: "Catalog New Part",
  description: "Adds a new component or subassembly to the parts catalog with weight and specification data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partNumber: reqStr(),
    partDescription: reqStr(),
    unitWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealProvenanceBinder = defineCreateObjectAction({
  objectType: objProvenanceBinder,
  apiName: "seal-provenance-binder",
  displayName: "Seal Provenance Binder",
  description: "Seals the provenance binder, computing the SHA-256 digest and marking the record as immutable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    binderDigest: reqStr(),
    isSealed: reqBool(),
    sealedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSilenReview = defineCreateObjectAction({
  objectType: objSilenMobilityReview,
  apiName: "approve-silen-review",
  displayName: "Approve Silen Mobility Review",
  description: "Approves a silen mobility review, setting compliance status and recording the reviewing authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStatus: reqStr(),
    reviewerId: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseVehicleLot = defineCreateObjectAction({
  objectType: objVehicleLot,
  apiName: "release-vehicle-lot",
  displayName: "Release Vehicle Lot",
  description: "Releases a completed vehicle lot for distribution after all attestations and reviews are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotNumber: reqStr(),
    unitCount: reqInt(),
    isReleased: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
