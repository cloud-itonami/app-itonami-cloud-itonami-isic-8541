import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerParticipantIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ageYears: {
      displayName: 'AgeYears';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    consentGranted: {
      displayName: 'ConsentGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    enrolledAt: {
      displayName: 'EnrolledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    shimei: {
      displayName: 'Shimei';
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
   * Creates a new participant intake record and initiates the enrolment workflow.
   */
  export interface Params {
    readonly ageYears: ActionParam.PrimitiveType<'integer'>;

    readonly consentGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrolledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly shimei: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new participant intake record and initiates the enrolment workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerParticipantIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerParticipantIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new participant intake record and initiates the enrolment workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} ageYears
 * @param {ActionParam.PrimitiveType<"boolean">} [consentGranted]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrolledAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} shimei
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerParticipantIntake extends ActionDefinition<registerParticipantIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerParticipantIntake';
    description: 'Creates a new participant intake record and initiates the enrolment workflow.';
    displayName: 'Register Participant Intake';
    modifiedEntities: {
      ParticipantIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerParticipantIntake.ParamsDefinition;
    rid: 'ri.action.register-participant-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-participant-intake';

    signatures: registerParticipantIntake.Signatures;
  };
  apiName: 'registerParticipantIntake';
  type: 'action';
  unsanitizedApiName: 'register-participant-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerParticipantIntake: registerParticipantIntake = {
  apiName: 'registerParticipantIntake',
  type: 'action',
  unsanitizedApiName: 'register-participant-intake',
  osdkMetadata: $osdkMetadata,
};
