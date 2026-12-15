import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MotoBuildCell } from './MotoBuildCell.js';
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

export namespace PartsCatalogEntry {
  export type PropertyKeys =
    | 'catalogedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isStockItem'
    | 'partId'
    | 'partName'
    | 'unitWeightGrams'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly feedsCells: MotoBuildCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogedAt'
     */
    readonly catalogedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsStockItem'
     */
    readonly isStockItem: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartId'
     */
    readonly partId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PartName'
     */
    readonly partName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitWeightGrams'
     */
    readonly unitWeightGrams: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PartsCatalogEntry, PartsCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartsCatalogEntry.Props = keyof PartsCatalogEntry.Props,
  > = $Osdk.Instance<PartsCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartsCatalogEntry.Props = keyof PartsCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PartsCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PartsCatalogEntry';
  primaryKeyApiName: 'partId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PartsCatalogEntry.ObjectSet;
    props: PartsCatalogEntry.Props;
    linksType: PartsCatalogEntry.Links;
    strictProps: PartsCatalogEntry.StrictProps;
    requiredProps: 'partId';
    apiName: 'PartsCatalogEntry';
    description: 'A single part or sub-assembly record in the futawa parts catalog with sourcing and specification metadata.';
    displayName: 'Parts Catalog Entry';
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
      feedsCells: $ObjectMetadata.Link<MotoBuildCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'partId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogedAt'
       */
      catalogedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsStockItem'
       */
      isStockItem: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartId'
       */
      partId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartName'
       */
      partName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitWeightGrams'
       */
      unitWeightGrams: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.PartsCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'partId';
    type: 'object';
    visibility: undefined;
  };
}

export const PartsCatalogEntry = {
  type: 'object',
  apiName: 'PartsCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'partId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PartsCatalogEntry',
  },
} satisfies PartsCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as PartsCatalogEntry;
