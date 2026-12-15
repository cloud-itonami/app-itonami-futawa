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

export namespace AttestationLexicon {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isImmutable'
    | 'lexiconId'
    | 'lexiconName'
    | 'schemaVersion'
    | 'updatedAt'
    | 'validationDigest'
    | 'wireFormat';

  export interface Links {
    readonly governedLots: VehicleLot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsImmutable'
     */
    readonly isImmutable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LexiconId'
     */
    readonly lexiconId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LexiconName'
     */
    readonly lexiconName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WireFormat'
     */
    readonly wireFormat: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AttestationLexicon, AttestationLexicon.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttestationLexicon.Props = keyof AttestationLexicon.Props,
  > = $Osdk.Instance<AttestationLexicon, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttestationLexicon.Props = keyof AttestationLexicon.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttestationLexicon extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttestationLexicon';
  primaryKeyApiName: 'lexiconId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttestationLexicon.ObjectSet;
    props: AttestationLexicon.Props;
    linksType: AttestationLexicon.Links;
    strictProps: AttestationLexicon.StrictProps;
    requiredProps: 'lexiconId';
    apiName: 'AttestationLexicon';
    description: 'A Kotoba S-form lexicon definition governing a specific attestation type (engine, frame, paint, electrical, vehicle lot, test record, silen mobility review).';
    displayName: 'Attestation Lexicon';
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
      governedLots: $ObjectMetadata.Link<VehicleLot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lexiconId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsImmutable'
       */
      isImmutable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconId'
       */
      lexiconId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconName'
       */
      lexiconName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WireFormat'
       */
      wireFormat: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AttestationLexicon';
    status: 'ACTIVE';
    titleProperty: 'lexiconId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttestationLexicon = {
  type: 'object',
  apiName: 'AttestationLexicon',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lexiconId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttestationLexicon',
  },
} satisfies AttestationLexicon & { internalDoNotUseMetadata: { rid: string } } as AttestationLexicon;
