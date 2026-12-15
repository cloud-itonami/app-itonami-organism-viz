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
  description: "Common governed interface for cloud-itonami/app-itonami-organism-viz under ADR-2608130100 and ADR-0093.",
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

export const objObservationCycle = defineObject({
  apiName: "ObservationCycle",
  displayName: "Observation Cycle",
  pluralDisplayName: "Observation Cycles",
  description: "A single observation cycle recording axis values and narrative text for an organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleText: str(),
    axisLabel: str(),
    axisValue: int(),
    axisMax: int(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlivenessVector = defineObject({
  apiName: "AlivenessVector",
  displayName: "Aliveness Vector",
  pluralDisplayName: "Aliveness Vectors",
  description: "Computed aliveness state A(t) = ⟨M, D, C, P, G⟩ — five independent dimensions, never summed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dimensionM: dbl(),
    dimensionD: dbl(),
    dimensionC: dbl(),
    dimensionP: dbl(),
    dimensionG: dbl(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdealStateRange = defineObject({
  apiName: "IdealStateRange",
  displayName: "Ideal State Range",
  pluralDisplayName: "Ideal State Ranges",
  description: "A symbol range definition used to check whether observed values fall within acceptable bounds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    symbolName: str(),
    rangeMin: dbl(),
    rangeMax: dbl(),
    isWithinBounds: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellAssessment = defineObject({
  apiName: "CellAssessment",
  displayName: "Cell Assessment",
  pluralDisplayName: "Cell Assessments",
  description: "An evaluation record for a single cell within the organism ecosystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellLabel: str(),
    cellCount: int(),
    assessmentScore: dbl(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPruningCandidate = defineObject({
  apiName: "PruningCandidate",
  displayName: "Pruning Candidate",
  pluralDisplayName: "Pruning Candidates",
  description: "A reported pruning candidate — the app never removes it; a human decides whether to prune.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateLabel: str(),
    pruningRationale: str(),
    isApproved: bool(),
    reportedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrganismApp = defineObject({
  apiName: "OrganismApp",
  displayName: "Organism App",
  pluralDisplayName: "Organism Apps",
  description: "The top-level application entity that aggregates cycles, aliveness vectors, and assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appTitle: str(),
    storageKey: str(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCycleBelongsToOrganism = defineLink({
  apiName: "cycleBelongsToOrganism",
  one: {
    object: objObservationCycle,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismApp,
    metadata: {
      apiName: "observationCycles",
      displayName: "observationCycles",
      pluralDisplayName: "observationCycles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAlivenessDerivedFromCycles = defineLink({
  apiName: "alivenessDerivedFromCycles",
  one: {
    object: objAlivenessVector,
    metadata: {
      apiName: "sourceCycles",
      displayName: "sourceCycles",
      pluralDisplayName: "sourceCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationCycle,
    metadata: {
      apiName: "alivenessVectors",
      displayName: "alivenessVectors",
      pluralDisplayName: "alivenessVectors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdealStateChecksRange = defineLink({
  apiName: "idealStateChecksRange",
  one: {
    object: objIdealStateRange,
    metadata: {
      apiName: "alivenessVector",
      displayName: "alivenessVector",
      pluralDisplayName: "alivenessVector",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlivenessVector,
    metadata: {
      apiName: "idealStateRanges",
      displayName: "idealStateRanges",
      pluralDisplayName: "idealStateRanges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellAssessmentBelongsToOrganism = defineLink({
  apiName: "cellAssessmentBelongsToOrganism",
  one: {
    object: objCellAssessment,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismApp,
    metadata: {
      apiName: "cellAssessments",
      displayName: "cellAssessments",
      pluralDisplayName: "cellAssessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPruningCandidateTargetsOrganism = defineLink({
  apiName: "pruningCandidateTargetsOrganism",
  one: {
    object: objPruningCandidate,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismApp,
    metadata: {
      apiName: "pruningCandidates",
      displayName: "pruningCandidates",
      pluralDisplayName: "pruningCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordObservationCycle = defineCreateObjectAction({
  objectType: objObservationCycle,
  apiName: "record-observation-cycle",
  displayName: "Record Observation Cycle",
  description: "Records a new observation cycle by parsing axis lines from pasted text.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleText: reqStr(),
    axisLabel: reqStr(),
    axisValue: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeAlivenessVector = defineCreateObjectAction({
  objectType: objAlivenessVector,
  apiName: "compute-aliveness-vector",
  displayName: "Compute Aliveness Vector",
  description: "Computes the five-dimension aliveness vector A(t) = ⟨M,D,C,P,G⟩ from recorded cycles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dimensionM: reqDbl(),
    dimensionD: reqDbl(),
    dimensionC: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckIdealStateRange = defineCreateObjectAction({
  objectType: objIdealStateRange,
  apiName: "check-ideal-state-range",
  displayName: "Check Ideal State Range",
  description: "Compares observed symbol values against defined ideal-state ranges.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    symbolName: reqStr(),
    rangeMin: reqDbl(),
    rangeMax: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessCell = defineCreateObjectAction({
  objectType: objCellAssessment,
  apiName: "assess-cell",
  displayName: "Assess Cell",
  description: "Performs an evaluation of a single cell and records the assessment score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellLabel: reqStr(),
    cellCount: reqInt(),
    assessmentScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportPruningCandidate = defineCreateObjectAction({
  objectType: objPruningCandidate,
  apiName: "report-pruning-candidate",
  displayName: "Report Pruning Candidate",
  description: "Reports a pruning candidate for human review — the app never removes it automatically.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateLabel: reqStr(),
    pruningRationale: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
