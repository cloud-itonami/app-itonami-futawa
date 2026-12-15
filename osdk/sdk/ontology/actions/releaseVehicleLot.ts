import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseVehicleLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displacementCc: {
      displayName: 'DisplacementCc';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isReleased: {
      displayName: 'IsReleased';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotSize: {
      displayName: 'LotSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewId: {
      displayName: 'ReviewId';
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
   * Marks a vehicle lot as released for delivery after all attestation and review gates have passed.
   */
  export interface Params {
    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displacementCc: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReleased: ActionParam.PrimitiveType<'boolean'>;

    readonly lexiconId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly lotSize: ActionParam.PrimitiveType<'integer'>;

    readonly releasedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a vehicle lot as released for delivery after all attestation and review gates have passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseVehicleLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseVehicleLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a vehicle lot as released for delivery after all attestation and review gates have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} displacementCc
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReleased
 * @param {ActionParam.PrimitiveType<"string">} [lexiconId]
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"integer">} lotSize
 * @param {ActionParam.PrimitiveType<"timestamp">} [releasedAt]
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseVehicleLot extends ActionDefinition<releaseVehicleLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseVehicleLot';
    description: 'Marks a vehicle lot as released for delivery after all attestation and review gates have passed.';
    displayName: 'Release Vehicle Lot';
    modifiedEntities: {
      VehicleLot: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseVehicleLot.ParamsDefinition;
    rid: 'ri.action.release-vehicle-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-vehicle-lot';

    signatures: releaseVehicleLot.Signatures;
  };
  apiName: 'releaseVehicleLot';
  type: 'action';
  unsanitizedApiName: 'release-vehicle-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseVehicleLot: releaseVehicleLot = {
  apiName: 'releaseVehicleLot',
  type: 'action',
  unsanitizedApiName: 'release-vehicle-lot',
  osdkMetadata: $osdkMetadata,
};
