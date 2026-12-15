import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogNewPart {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogedAt: {
      displayName: 'CatalogedAt';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isStockItem: {
      displayName: 'IsStockItem';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    partId: {
      displayName: 'PartId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partName: {
      displayName: 'PartName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitWeightGrams: {
      displayName: 'UnitWeightGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Adds a new part or sub-assembly to the futawa parts catalog with weight and sourcing metadata.
   */
  export interface Params {
    readonly catalogedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStockItem: ActionParam.PrimitiveType<'boolean'>;

    readonly partId: ActionParam.PrimitiveType<'string'>;

    readonly partName: ActionParam.PrimitiveType<'string'>;

    readonly unitWeightGrams: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new part or sub-assembly to the futawa parts catalog with weight and sourcing metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogNewPart.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogNewPart.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new part or sub-assembly to the futawa parts catalog with weight and sourcing metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isStockItem
 * @param {ActionParam.PrimitiveType<"string">} partId
 * @param {ActionParam.PrimitiveType<"string">} partName
 * @param {ActionParam.PrimitiveType<"double">} unitWeightGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogNewPart extends ActionDefinition<catalogNewPart.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogNewPart';
    description: 'Adds a new part or sub-assembly to the futawa parts catalog with weight and sourcing metadata.';
    displayName: 'Catalog New Part';
    modifiedEntities: {
      PartsCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogNewPart.ParamsDefinition;
    rid: 'ri.action.catalog-new-part';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-new-part';

    signatures: catalogNewPart.Signatures;
  };
  apiName: 'catalogNewPart';
  type: 'action';
  unsanitizedApiName: 'catalog-new-part';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogNewPart: catalogNewPart = {
  apiName: 'catalogNewPart',
  type: 'action',
  unsanitizedApiName: 'catalog-new-part',
  osdkMetadata: $osdkMetadata,
};
