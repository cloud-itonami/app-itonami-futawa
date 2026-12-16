<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-futawa — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-futawa-v1`
- **Display Name**: Futawa Motorcycle Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `futawaMotoManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `futawaMotoManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MotoBuildCell` (PK: `entityId`) — A manufacturing cell representing a discrete assembly stage in the motorcycle production pipeline, from frame welding through final assembly and dyno/road testing.
- `AttestationLexicon` (PK: `entityId`) — A lexicon entry that defines and validates a specific attestation type (engine, frame, paint, electrical, vehicle lot) used in the manufacturing quality assurance process.
- `PartsCatalogEntry` (PK: `entityId`) — A catalog entry for a motorcycle component or subassembly, tracking provenance, specifications, and supply chain status.
- `ProvenanceBinder` (PK: `entityId`) — A sealed provenance record that binds attestation lexicons, parts catalog entries, and build cell outputs into a verifiable chain of custody for a manufactured motorcycle.
- `SilenMobilityReview` (PK: `entityId`) — A governance review record for adherent personal mobility compliance, evaluating whether a motorcycle design meets Tier-B regulatory and safety standards.
- `VehicleLot` (PK: `entityId`) — A production lot of motorcycles that have completed manufacturing, passed attestation, and are eligible for release to distribution.
