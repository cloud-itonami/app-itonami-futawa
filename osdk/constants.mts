export const REPO_FULL_NAME = "cloud-itonami/app-itonami-futawa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-futawa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.futawamotomanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFutawa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Futawa Motorcycle Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B small-displacement motorcycle manufacturing ontology governing build cells, attestation lexicons, parts catalog, provenance binders, silen mobility reviews, and vehicle lot releases." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "futawaMotoManufacturingToRepositoryAnchor",
    "fromObject": "MotoBuildCell",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "futawaMotoManufacturingToCanonicalParent",
    "fromObject": "MotoBuildCell",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/futawa-moto-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MotoBuildCell": "entityId",
  "AttestationLexicon": "entityId",
  "PartsCatalogEntry": "entityId",
  "ProvenanceBinder": "entityId",
  "SilenMobilityReview": "entityId",
  "VehicleLot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-build-cell": {
    "objectType": "MotoBuildCell",
    "primaryKey": "entityId"
  },
  "catalog-new-part": {
    "objectType": "PartsCatalogEntry",
    "primaryKey": "entityId"
  },
  "seal-provenance-binder": {
    "objectType": "ProvenanceBinder",
    "primaryKey": "entityId"
  },
  "approve-silen-review": {
    "objectType": "SilenMobilityReview",
    "primaryKey": "entityId"
  },
  "release-vehicle-lot": {
    "objectType": "VehicleLot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
