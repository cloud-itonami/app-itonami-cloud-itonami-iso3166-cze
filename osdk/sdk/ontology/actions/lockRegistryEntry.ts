import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lockRegistryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTrailCount: {
      displayName: 'AuditTrailCount';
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryKey: {
      displayName: 'RegistryKey';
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
   * Locks a registry entry against further mutation, typically after all phases are complete and all obligations are fulfilled.
   */
  export interface Params {
    readonly auditTrailCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks a registry entry against further mutation, typically after all phases are complete and all obligations are fulfilled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lockRegistryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lockRegistryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks a registry entry against further mutation, typically after all phases are complete and all obligations are fulfilled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} auditTrailCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdated
 * @param {ActionParam.PrimitiveType<"string">} registryKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface lockRegistryEntry extends ActionDefinition<lockRegistryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockRegistryEntry';
    description: 'Locks a registry entry against further mutation, typically after all phases are complete and all obligations are fulfilled.';
    displayName: 'Lock Compliance Registry Entry';
    modifiedEntities: {
      ComplianceRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: lockRegistryEntry.ParamsDefinition;
    rid: 'ri.action.lock-registry-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lock-registry-entry';

    signatures: lockRegistryEntry.Signatures;
  };
  apiName: 'lockRegistryEntry';
  type: 'action';
  unsanitizedApiName: 'lock-registry-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const lockRegistryEntry: lockRegistryEntry = {
  apiName: 'lockRegistryEntry',
  type: 'action',
  unsanitizedApiName: 'lock-registry-entry',
  osdkMetadata: $osdkMetadata,
};
