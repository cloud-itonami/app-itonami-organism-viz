export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organism-viz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organism-viz-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.organismvizaliveness" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganismViz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Organism Viz Aliveness Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the five-dimensional aliveness vector A(t)=⟨M,D,C,P,G⟩ of an Itonami organism, its observation cycles, ideal-state ranges, cell assessments, and pruning candidates within a local-first Tauri ap" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "organismVizAlivenessToRepositoryAnchor",
    "fromObject": "OrganismApp",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "organismVizAlivenessToCanonicalParent",
    "fromObject": "OrganismApp",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/organism-viz-aliveness-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrganismApp": "entityId",
  "ObservationCycle": "entityId",
  "AlivenessVector": "entityId",
  "IdealStateRange": "entityId",
  "CellAssessment": "entityId",
  "PruningCandidate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-observation-cycle": {
    "objectType": "ObservationCycle",
    "primaryKey": "entityId"
  },
  "compute-aliveness-vector": {
    "objectType": "AlivenessVector",
    "primaryKey": "entityId"
  },
  "check-ideal-state-range": {
    "objectType": "IdealStateRange",
    "primaryKey": "entityId"
  },
  "assess-cell": {
    "objectType": "CellAssessment",
    "primaryKey": "entityId"
  },
  "report-pruning-candidate": {
    "objectType": "PruningCandidate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
