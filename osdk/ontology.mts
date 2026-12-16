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

export const objOrganismApp = defineObject({
  apiName: "OrganismApp",
  displayName: "Organism App",
  pluralDisplayName: "Organism Apps",
  description: "The top-level organism visualization application instance that owns observation cycles, aliveness vectors, and pruning candidates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appTitle: str(),
    storageKey: str(),
    storeId: str(),
    lastModifiedAt: ts(),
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

export const objObservationCycle = defineObject({
  apiName: "ObservationCycle",
  displayName: "Observation Cycle",
  pluralDisplayName: "Observation Cycles",
  description: "A single observation cycle recording axis values (Motion, etc.) and cell counts for aliveness computation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleIndex: int(),
    cycleText: str(),
    axisLabel: str(),
    axisValue: int(),
    axisMax: int(),
    cellCount: int(),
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

export const objAlivenessVector = defineObject({
  apiName: "AlivenessVector",
  displayName: "Aliveness Vector",
  pluralDisplayName: "Aliveness Vectors",
  description: "The five-dimensional aliveness vector A(t)=⟨M,D,C,P,G⟩ computed from observation cycles; never reduced to a single scalar.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mComponent: dbl(),
    dComponent: dbl(),
    cComponent: dbl(),
    pComponent: dbl(),
    gComponent: dbl(),
    computedAt: ts(),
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

export const objIdealStateRange = defineObject({
  apiName: "IdealStateRange",
  displayName: "Ideal State Range",
  pluralDisplayName: "Ideal State Ranges",
  description: "A named symbol range defining the ideal state for a given metric (e.g. v_adr, n_cells) used during range reconciliation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    symbolName: str(),
    lowerBound: dbl(),
    upperBound: dbl(),
    isWithinRange: bool(),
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

export const objCellAssessment = defineObject({
  apiName: "CellAssessment",
  displayName: "Cell Assessment",
  pluralDisplayName: "Cell Assessments",
  description: "An individual assessment of a cell within the organism, evaluating its state against ideal ranges.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellLabel: str(),
    assessmentScore: dbl(),
    isViable: bool(),
    assessedAt: ts(),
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

export const objPruningCandidate = defineObject({
  apiName: "PruningCandidate",
  displayName: "Pruning Candidate",
  pluralDisplayName: "Pruning Candidates",
  description: "A reported candidate for pruning; the app never deletes it automatically — a human decides whether to prune.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateLabel: str(),
    pruningScore: dbl(),
    isApproved: bool(),
    reportedAt: ts(),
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

export const linkOrganismHasObservationCycle = defineLink({
  apiName: "organismHasObservationCycle",
  one: {
    object: objOrganismApp,
    metadata: {
      apiName: "observationCycles",
      displayName: "observationCycles",
      pluralDisplayName: "observationCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationCycle,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismHasAlivenessVector = defineLink({
  apiName: "organismHasAlivenessVector",
  one: {
    object: objOrganismApp,
    metadata: {
      apiName: "alivenessVectors",
      displayName: "alivenessVectors",
      pluralDisplayName: "alivenessVectors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlivenessVector,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationCycleYieldsAliveness = defineLink({
  apiName: "observationCycleYieldsAliveness",
  one: {
    object: objObservationCycle,
    metadata: {
      apiName: "alivenessVectors",
      displayName: "alivenessVectors",
      pluralDisplayName: "alivenessVectors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlivenessVector,
    metadata: {
      apiName: "observationCycle",
      displayName: "observationCycle",
      pluralDisplayName: "observationCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismHasIdealStateRange = defineLink({
  apiName: "organismHasIdealStateRange",
  one: {
    object: objOrganismApp,
    metadata: {
      apiName: "idealStateRanges",
      displayName: "idealStateRanges",
      pluralDisplayName: "idealStateRanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdealStateRange,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismHasPruningCandidate = defineLink({
  apiName: "organismHasPruningCandidate",
  one: {
    object: objOrganismApp,
    metadata: {
      apiName: "pruningCandidates",
      displayName: "pruningCandidates",
      pluralDisplayName: "pruningCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPruningCandidate,
    metadata: {
      apiName: "organismApp",
      displayName: "organismApp",
      pluralDisplayName: "organismApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "organismVizAlivenessToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "organismVizAlivenessGovernedRecords",
      displayName: "organismVizAlivenessGovernedRecords",
      pluralDisplayName: "organismVizAlivenessGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismApp,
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
  apiName: "organismVizAlivenessToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "organismVizAlivenessDomainItems",
      displayName: "organismVizAlivenessDomainItems",
      pluralDisplayName: "organismVizAlivenessDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismApp,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordObservationCycle = defineCreateObjectAction({
  objectType: objObservationCycle,
  apiName: "record-observation-cycle",
  displayName: "Record Observation Cycle",
  description: "Records a new observation cycle by parsing axis lines (e.g. Motion / 7 / 10) from pasted text and creating a cycle entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleIndex: reqInt(),
    cycleText: reqStr(),
    axisLabel: reqStr(),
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
  description: "Computes the five-dimensional aliveness vector A(t)=⟨M,D,C,P,G⟩ from linked observation cycles without producing a scalar total.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mComponent: reqDbl(),
    dComponent: reqDbl(),
    cComponent: reqDbl(),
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
  description: "Reconciles current organism metrics against defined ideal state ranges (e.g. v_adr, n_cells) and updates isWithinRange.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    symbolName: reqStr(),
    lowerBound: reqDbl(),
    upperBound: reqDbl(),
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
  description: "Performs an individual cell assessment, evaluating viability and scoring against ideal state ranges.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellLabel: reqStr(),
    assessmentScore: reqDbl(),
    isViable: reqBool(),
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
  description: "Reports a pruning candidate for human review; the organism app never auto-deletes — the human decides.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateLabel: reqStr(),
    pruningScore: reqDbl(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
