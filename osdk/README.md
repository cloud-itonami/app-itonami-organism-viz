<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-organism-viz — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-organism-viz-v1`
- **Display Name**: Organism Viz Aliveness Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `organismVizAlivenessToRepositoryAnchor` -> `gov.RepositoryAnchor`, `organismVizAlivenessToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OrganismApp` (PK: `entityId`) — The top-level organism visualization application instance that owns observation cycles, aliveness vectors, and pruning candidates.
- `ObservationCycle` (PK: `entityId`) — A single observation cycle recording axis values (Motion, etc.) and cell counts for aliveness computation.
- `AlivenessVector` (PK: `entityId`) — The five-dimensional aliveness vector A(t)=⟨M,D,C,P,G⟩ computed from observation cycles; never reduced to a single scalar.
- `IdealStateRange` (PK: `entityId`) — A named symbol range defining the ideal state for a given metric (e.g. v_adr, n_cells) used during range reconciliation.
- `CellAssessment` (PK: `entityId`) — An individual assessment of a cell within the organism, evaluating its state against ideal ranges.
- `PruningCandidate` (PK: `entityId`) — A reported candidate for pruning; the app never deletes it automatically — a human decides whether to prune.
