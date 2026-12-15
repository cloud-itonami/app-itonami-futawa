import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VehicleLot } from './VehicleLot.js';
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

export namespace ProvenanceBinder {
  export type PropertyKeys =
    | 'binderId'
    | 'chainDepth'
    | 'createdAt'
    | 'didAnchor'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'lotId'
    | 'sealedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundLot: $SingleLinkAccessor<VehicleLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BinderId'
     */
    readonly binderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChainDepth'
     */
    readonly chainDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidAnchor'
     */
    readonly didAnchor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealedAt'
     */
    readonly sealedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProvenanceBinder, ProvenanceBinder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvenanceBinder.Props = keyof ProvenanceBinder.Props,
  > = $Osdk.Instance<ProvenanceBinder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvenanceBinder.Props = keyof ProvenanceBinder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProvenanceBinder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProvenanceBinder';
  primaryKeyApiName: 'binderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProvenanceBinder.ObjectSet;
    props: ProvenanceBinder.Props;
    linksType: ProvenanceBinder.Links;
    strictProps: ProvenanceBinder.StrictProps;
    requiredProps: 'binderId';
    apiName: 'ProvenanceBinder';
    description: 'A provenance record that chains attestation artifacts across manufacturing cells for traceability.';
    displayName: 'Provenance Binder';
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
      boundLot: $ObjectMetadata.Link<VehicleLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'binderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BinderId'
       */
      binderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainDepth'
       */
      chainDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidAnchor'
       */
      didAnchor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealedAt'
       */
      sealedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProvenanceBinder';
    status: 'ACTIVE';
    titleProperty: 'binderId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProvenanceBinder = {
  type: 'object',
  apiName: 'ProvenanceBinder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'binderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProvenanceBinder',
  },
} satisfies ProvenanceBinder & { internalDoNotUseMetadata: { rid: string } } as ProvenanceBinder;
