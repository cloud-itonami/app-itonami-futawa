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
  description: "Common governed interface for cloud-itonami/app-itonami-futawa under ADR-2608130100 and ADR-0093.",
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

export const objMotoBuildCell = defineObject({
  apiName: "MotoBuildCell",
  displayName: "Manufacturing Cell",
  pluralDisplayName: "Manufacturing Cells",
  description: "A named production cell in the motorcycle assembly pipeline (frame welding, drivetrain, electrical harness, suspension/brake, paint, final assembly, dyno/road test).",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    sequenceOrder: int(),
    isActive: bool(),
    lastCalibration: ts(),
    partId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationLexicon = defineObject({
  apiName: "AttestationLexicon",
  displayName: "Attestation Lexicon",
  pluralDisplayName: "Attestation Lexicons",
  description: "A Kotoba S-form lexicon definition governing a specific attestation type (engine, frame, paint, electrical, vehicle lot, test record, silen mobility review).",
  primaryKeyPropertyApiName: "lexiconId",
  titlePropertyApiName: "lexiconId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lexiconId: str(),
    lexiconName: str(),
    wireFormat: str(),
    schemaVersion: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsCatalogEntry = defineObject({
  apiName: "PartsCatalogEntry",
  displayName: "Parts Catalog Entry",
  pluralDisplayName: "Parts Catalog Entrys",
  description: "A single part or sub-assembly record in the futawa parts catalog with sourcing and specification metadata.",
  primaryKeyPropertyApiName: "partId",
  titlePropertyApiName: "partId",
  implementsInterfaces: interfaceMapping,
  properties: {
    partId: str(),
    partName: str(),
    unitWeightGrams: dbl(),
    isStockItem: bool(),
    catalogedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleLot = defineObject({
  apiName: "VehicleLot",
  displayName: "Vehicle Lot",
  pluralDisplayName: "Vehicle Lots",
  description: "A production lot of motorcycles sharing a common build configuration and attestation bundle.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    lotSize: int(),
    displacementCc: int(),
    isReleased: bool(),
    releasedAt: ts(),
    cellId: str(),
    lexiconId: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenMobilityReview = defineObject({
  apiName: "SilenMobilityReview",
  displayName: "Silen Mobility Review",
  pluralDisplayName: "Silen Mobility Reviews",
  description: "A regulatory or internal review record for silen (silent/low-noise) mobility compliance of a motorcycle model.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewStatus: str(),
    noiseDbRating: dbl(),
    isCompliant: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceBinder = defineObject({
  apiName: "ProvenanceBinder",
  displayName: "Provenance Binder",
  pluralDisplayName: "Provenance Binders",
  description: "A provenance record that chains attestation artifacts across manufacturing cells for traceability.",
  primaryKeyPropertyApiName: "binderId",
  titlePropertyApiName: "binderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    binderId: str(),
    chainDepth: int(),
    isVerified: bool(),
    sealedAt: ts(),
    didAnchor: str(),
    lotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellProducesLot = defineLink({
  apiName: "cellProducesLot",
  one: {
    object: objMotoBuildCell,
    metadata: {
      apiName: "producedLots",
      displayName: "producedLots",
      pluralDisplayName: "producedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleLot,
    metadata: {
      apiName: "producingCell",
      displayName: "producingCell",
      pluralDisplayName: "producingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkLotBindsProvenance = defineLink({
  apiName: "lotBindsProvenance",
  one: {
    object: objVehicleLot,
    metadata: {
      apiName: "provenanceBinders",
      displayName: "provenanceBinders",
      pluralDisplayName: "provenanceBinders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceBinder,
    metadata: {
      apiName: "boundLot",
      displayName: "boundLot",
      pluralDisplayName: "boundLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkLexiconGovernsLot = defineLink({
  apiName: "lexiconGovernsLot",
  one: {
    object: objAttestationLexicon,
    metadata: {
      apiName: "governedLots",
      displayName: "governedLots",
      pluralDisplayName: "governedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleLot,
    metadata: {
      apiName: "governingLexicon",
      displayName: "governingLexicon",
      pluralDisplayName: "governingLexicon",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lexiconId",
});

export const linkCatalogPartFeedsCell = defineLink({
  apiName: "catalogPartFeedsCell",
  one: {
    object: objPartsCatalogEntry,
    metadata: {
      apiName: "feedsCells",
      displayName: "feedsCells",
      pluralDisplayName: "feedsCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotoBuildCell,
    metadata: {
      apiName: "sourcePart",
      displayName: "sourcePart",
      pluralDisplayName: "sourcePart",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "partId",
});

export const linkReviewCertifiesLot = defineLink({
  apiName: "reviewCertifiesLot",
  one: {
    object: objSilenMobilityReview,
    metadata: {
      apiName: "certifiedLots",
      displayName: "certifiedLots",
      pluralDisplayName: "certifiedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleLot,
    metadata: {
      apiName: "certifyingReview",
      displayName: "certifyingReview",
      pluralDisplayName: "certifyingReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const actionRegisterBuildCell = defineCreateObjectAction({
  objectType: objMotoBuildCell,
  apiName: "register-build-cell",
  displayName: "Register Build Cell",
  description: "Registers a new manufacturing cell in the assembly pipeline with sequence ordering and calibration metadata.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellName: reqStr(),
    sequenceOrder: reqInt(),
    isActive: reqBool(),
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
  description: "Seals a provenance binder for immutability, anchoring it to a DID and marking it cryptographically verified.",
  status: "active",
  parameterConfiguration: {
    binderId: reqStr(),
    chainDepth: reqInt(),
    isVerified: reqBool(),
    sealedAt: reqTs(),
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
  description: "Marks a vehicle lot as released for delivery after all attestation and review gates have passed.",
  status: "active",
  parameterConfiguration: {
    lotId: reqStr(),
    lotSize: reqInt(),
    displacementCc: reqInt(),
    isReleased: reqBool(),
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
  displayName: "Approve Silen Review",
  description: "Approves a silen mobility review when noise and compliance thresholds are met.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewStatus: reqStr(),
    noiseDbRating: reqDbl(),
    isCompliant: reqBool(),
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
  description: "Adds a new part or sub-assembly to the futawa parts catalog with weight and sourcing metadata.",
  status: "active",
  parameterConfiguration: {
    partId: reqStr(),
    partName: reqStr(),
    unitWeightGrams: reqDbl(),
    isStockItem: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
