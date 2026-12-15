import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealProvenanceBinder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binderId: {
      displayName: 'BinderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chainDepth: {
      displayName: 'ChainDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didAnchor: {
      displayName: 'DidAnchor';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Seals a provenance binder for immutability, anchoring it to a DID and marking it cryptographically verified.
   */
  export interface Params {
    readonly binderId: ActionParam.PrimitiveType<'string'>;

    readonly chainDepth: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didAnchor?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly lotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals a provenance binder for immutability, anchoring it to a DID and marking it cryptographically verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealProvenanceBinder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealProvenanceBinder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals a provenance binder for immutability, anchoring it to a DID and marking it cryptographically verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} binderId
 * @param {ActionParam.PrimitiveType<"integer">} chainDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [didAnchor]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} [lotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} sealedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealProvenanceBinder extends ActionDefinition<sealProvenanceBinder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealProvenanceBinder';
    description: 'Seals a provenance binder for immutability, anchoring it to a DID and marking it cryptographically verified.';
    displayName: 'Seal Provenance Binder';
    modifiedEntities: {
      ProvenanceBinder: {
        created: true;
        modified: false;
      };
    };
    parameters: sealProvenanceBinder.ParamsDefinition;
    rid: 'ri.action.seal-provenance-binder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-provenance-binder';

    signatures: sealProvenanceBinder.Signatures;
  };
  apiName: 'sealProvenanceBinder';
  type: 'action';
  unsanitizedApiName: 'seal-provenance-binder';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealProvenanceBinder: sealProvenanceBinder = {
  apiName: 'sealProvenanceBinder',
  type: 'action',
  unsanitizedApiName: 'seal-provenance-binder',
  osdkMetadata: $osdkMetadata,
};
