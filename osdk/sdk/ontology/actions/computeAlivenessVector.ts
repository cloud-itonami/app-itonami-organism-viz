import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeAlivenessVector {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dimensionC: {
      displayName: 'DimensionC';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dimensionD: {
      displayName: 'DimensionD';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dimensionG: {
      displayName: 'DimensionG';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dimensionM: {
      displayName: 'DimensionM';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dimensionP: {
      displayName: 'DimensionP';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Computes the five-dimension aliveness vector A(t) = ⟨M,D,C,P,G⟩ from recorded cycles.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dimensionC: ActionParam.PrimitiveType<'double'>;

    readonly dimensionD: ActionParam.PrimitiveType<'double'>;

    readonly dimensionG?: ActionParam.PrimitiveType<'double'> | null;

    readonly dimensionM: ActionParam.PrimitiveType<'double'>;

    readonly dimensionP?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes the five-dimension aliveness vector A(t) = ⟨M,D,C,P,G⟩ from recorded cycles.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeAlivenessVector.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeAlivenessVector.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes the five-dimension aliveness vector A(t) = ⟨M,D,C,P,G⟩ from recorded cycles.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dimensionC
 * @param {ActionParam.PrimitiveType<"double">} dimensionD
 * @param {ActionParam.PrimitiveType<"double">} [dimensionG]
 * @param {ActionParam.PrimitiveType<"double">} dimensionM
 * @param {ActionParam.PrimitiveType<"double">} [dimensionP]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeAlivenessVector extends ActionDefinition<computeAlivenessVector.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeAlivenessVector';
    description: 'Computes the five-dimension aliveness vector A(t) = ⟨M,D,C,P,G⟩ from recorded cycles.';
    displayName: 'Compute Aliveness Vector';
    modifiedEntities: {
      AlivenessVector: {
        created: true;
        modified: false;
      };
    };
    parameters: computeAlivenessVector.ParamsDefinition;
    rid: 'ri.action.compute-aliveness-vector';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-aliveness-vector';

    signatures: computeAlivenessVector.Signatures;
  };
  apiName: 'computeAlivenessVector';
  type: 'action';
  unsanitizedApiName: 'compute-aliveness-vector';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeAlivenessVector: computeAlivenessVector = {
  apiName: 'computeAlivenessVector',
  type: 'action',
  unsanitizedApiName: 'compute-aliveness-vector',
  osdkMetadata: $osdkMetadata,
};
