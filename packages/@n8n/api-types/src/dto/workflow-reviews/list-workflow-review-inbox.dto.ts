import { z } from 'zod';

import {
	type WorkflowReviewRequestDecision,
	type WorkflowReviewRequestState,
	workflowReviewRequestStateSchema,
} from '../../workflow-review-request-summary';
import { Z } from '../../zod-class';

/**
 * Inbox list item — richer than {@link WorkflowReviewRequestSummary}, which is
 * the workflow-scoped list payload used by the review-required toggle sync.
 */
export interface WorkflowReviewInboxItemDto {
	id: string;
	projectId: string;
	title: string;
	workflowName: string | null;
	decision: WorkflowReviewRequestDecision;
	state: WorkflowReviewRequestState;
	createdAt: string;
	updatedAt: string;
}

export class ListWorkflowReviewInboxQueryDto extends Z.class({
	limit: z.coerce.number().int().min(1).max(100).default(15),
	cursor: z.string().min(1).max(36).optional(),
	state: workflowReviewRequestStateSchema.optional(),
}) {}

export interface ListWorkflowReviewInboxResponse {
	data: WorkflowReviewInboxItemDto[];
	nextCursor: string | null;
	hasMore: boolean;
}

export interface GetWorkflowReviewInboxSummaryResponse {
	hasAny: boolean;
}
