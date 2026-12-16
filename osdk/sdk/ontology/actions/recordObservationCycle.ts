import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordObservationCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    axisLabel: {
      displayName: 'AxisLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    axisMax: {
      displayName: 'AxisMax';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    axisValue: {
      displayName: 'AxisValue';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellCount: {
      displayName: 'CellCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleIndex: {
      displayName: 'CycleIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cycleText: {
      displayName: 'CycleText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new observation cycle by parsing axis lines (e.g. Motion / 7 / 10) from pasted text and creating a cycle entity.
   */
  export interface Params {
    readonly axisLabel: ActionParam.PrimitiveType<'string'>;

    readonly axisMax?: ActionParam.PrimitiveType<'integer'> | null;

    readonly axisValue?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleIndex: ActionParam.PrimitiveType<'integer'>;

    readonly cycleText: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new observation cycle by parsing axis lines (e.g. Motion / 7 / 10) from pasted text and creating a cycle entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordObservationCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordObservationCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new observation cycle by parsing axis lines (e.g. Motion / 7 / 10) from pasted text and creating a cycle entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} axisLabel
 * @param {ActionParam.PrimitiveType<"integer">} [axisMax]
 * @param {ActionParam.PrimitiveType<"integer">} [axisValue]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} [cellCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cycleIndex
 * @param {ActionParam.PrimitiveType<"string">} cycleText
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordObservationCycle extends ActionDefinition<recordObservationCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordObservationCycle';
    description: 'Records a new observation cycle by parsing axis lines (e.g. Motion / 7 / 10) from pasted text and creating a cycle entity.';
    displayName: 'Record Observation Cycle';
    modifiedEntities: {
      ObservationCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: recordObservationCycle.ParamsDefinition;
    rid: 'ri.action.record-observation-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-observation-cycle';

    signatures: recordObservationCycle.Signatures;
  };
  apiName: 'recordObservationCycle';
  type: 'action';
  unsanitizedApiName: 'record-observation-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordObservationCycle: recordObservationCycle = {
  apiName: 'recordObservationCycle',
  type: 'action',
  unsanitizedApiName: 'record-observation-cycle',
  osdkMetadata: $osdkMetadata,
};
