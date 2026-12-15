import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerComplianceEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerVersion: {
      displayName: 'AuditLedgerVersion';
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
    entityName: {
      displayName: 'EntityName';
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
    isSmeLeadSchemeEligible: {
      displayName: 'IsSmeLeadSchemeEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uenNumber: {
      displayName: 'UenNumber';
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
   * Creates a new compliance registry record for an entity and initializes the audit ledger.
   */
  export interface Params {
    readonly auditLedgerVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSmeLeadSchemeEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uenNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new compliance registry record for an entity and initializes the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerComplianceEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerComplianceEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new compliance registry record for an entity and initializes the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [auditLedgerVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSmeLeadSchemeEligible]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} uenNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerComplianceEntity extends ActionDefinition<registerComplianceEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerComplianceEntity';
    description: 'Creates a new compliance registry record for an entity and initializes the audit ledger.';
    displayName: 'Register Compliance Entity';
    modifiedEntities: {
      ComplianceRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerComplianceEntity.ParamsDefinition;
    rid: 'ri.action.register-compliance-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-compliance-entity';

    signatures: registerComplianceEntity.Signatures;
  };
  apiName: 'registerComplianceEntity';
  type: 'action';
  unsanitizedApiName: 'register-compliance-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerComplianceEntity: registerComplianceEntity = {
  apiName: 'registerComplianceEntity',
  type: 'action',
  unsanitizedApiName: 'register-compliance-entity',
  osdkMetadata: $osdkMetadata,
};
