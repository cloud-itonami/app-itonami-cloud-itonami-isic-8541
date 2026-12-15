import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenCoachingStaffBackground {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backgroundCheckStatus: {
      displayName: 'BackgroundCheckStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    hiredAt: {
      displayName: 'HiredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    staffName: {
      displayName: 'StaffName';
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
   * Triggers a background-check screening workflow for a coaching staff member.
   */
  export interface Params {
    readonly backgroundCheckStatus: ActionParam.PrimitiveType<'string'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hiredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly staffName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a background-check screening workflow for a coaching staff member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenCoachingStaffBackground.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenCoachingStaffBackground.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a background-check screening workflow for a coaching staff member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backgroundCheckStatus
 * @param {ActionParam.PrimitiveType<"integer">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [hiredAt]
 * @param {ActionParam.PrimitiveType<"string">} staffName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenCoachingStaffBackground extends ActionDefinition<screenCoachingStaffBackground.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenCoachingStaffBackground';
    description: 'Triggers a background-check screening workflow for a coaching staff member.';
    displayName: 'Screen Coaching Staff Background';
    modifiedEntities: {
      CoachingStaffRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: screenCoachingStaffBackground.ParamsDefinition;
    rid: 'ri.action.screen-coaching-staff-background';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-coaching-staff-background';

    signatures: screenCoachingStaffBackground.Signatures;
  };
  apiName: 'screenCoachingStaffBackground';
  type: 'action';
  unsanitizedApiName: 'screen-coaching-staff-background';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenCoachingStaffBackground: screenCoachingStaffBackground = {
  apiName: 'screenCoachingStaffBackground',
  type: 'action',
  unsanitizedApiName: 'screen-coaching-staff-background',
  osdkMetadata: $osdkMetadata,
};
