import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ObservationCycle } from './ObservationCycle.js';
import type { IdealStateRange } from './IdealStateRange.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AlivenessVector {
  export type PropertyKeys =
    | 'computedAt'
    | 'createdAt'
    | 'dimensionC'
    | 'dimensionD'
    | 'dimensionG'
    | 'dimensionM'
    | 'dimensionP'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly idealStateRanges: $SingleLinkAccessor<IdealStateRange>;
    readonly sourceCycles: ObservationCycle.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DimensionC'
     */
    readonly dimensionC: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DimensionD'
     */
    readonly dimensionD: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DimensionG'
     */
    readonly dimensionG: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DimensionM'
     */
    readonly dimensionM: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DimensionP'
     */
    readonly dimensionP: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AlivenessVector, AlivenessVector.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AlivenessVector.Props = keyof AlivenessVector.Props,
  > = $Osdk.Instance<AlivenessVector, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AlivenessVector.Props = keyof AlivenessVector.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AlivenessVector extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AlivenessVector';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AlivenessVector.ObjectSet;
    props: AlivenessVector.Props;
    linksType: AlivenessVector.Links;
    strictProps: AlivenessVector.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AlivenessVector';
    description: 'Computed aliveness state A(t) = ⟨M, D, C, P, G⟩ — five independent dimensions, never summed.';
    displayName: 'Aliveness Vector';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      idealStateRanges: $ObjectMetadata.Link<IdealStateRange, false>;
      sourceCycles: $ObjectMetadata.Link<ObservationCycle, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DimensionC'
       */
      dimensionC: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DimensionD'
       */
      dimensionD: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DimensionG'
       */
      dimensionG: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DimensionM'
       */
      dimensionM: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DimensionP'
       */
      dimensionP: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AlivenessVector';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AlivenessVector = {
  type: 'object',
  apiName: 'AlivenessVector',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AlivenessVector',
  },
} satisfies AlivenessVector & { internalDoNotUseMetadata: { rid: string } } as AlivenessVector;
