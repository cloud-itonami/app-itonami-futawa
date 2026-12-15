export const REPO_FULL_NAME = "cloud-itonami/app-itonami-futawa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-futawa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.futawamotomanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFutawa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Futawa Motorcycle Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B small-displacement motorcycle manufacturing ontology covering frame-to-dyno production cells, attestation lexicons, parts catalog, and silen mobility review workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/futawa-moto-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MotoBuildCell": "cellId",
  "AttestationLexicon": "lexiconId",
  "PartsCatalogEntry": "partId",
  "VehicleLot": "lotId",
  "SilenMobilityReview": "reviewId",
  "ProvenanceBinder": "binderId"
} as const;
export const ACTION_BINDINGS = {
  "register-build-cell": {
    "objectType": "MotoBuildCell",
    "primaryKey": "cellId"
  },
  "seal-provenance-binder": {
    "objectType": "ProvenanceBinder",
    "primaryKey": "binderId"
  },
  "release-vehicle-lot": {
    "objectType": "VehicleLot",
    "primaryKey": "lotId"
  },
  "approve-silen-review": {
    "objectType": "SilenMobilityReview",
    "primaryKey": "reviewId"
  },
  "catalog-new-part": {
    "objectType": "PartsCatalogEntry",
    "primaryKey": "partId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
