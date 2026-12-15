export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organism-viz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organism-viz-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiorganismviz" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganismViz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Organism Viz Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking organism aliveness across five dimensions (M, D, C, P, G), observation cycles, ideal-state ranges, cell assessments, and pruning candidates within the Itonami ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-organism-viz-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ObservationCycle": "entityId",
  "AlivenessVector": "entityId",
  "IdealStateRange": "entityId",
  "CellAssessment": "entityId",
  "PruningCandidate": "entityId",
  "OrganismApp": "entityId"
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
