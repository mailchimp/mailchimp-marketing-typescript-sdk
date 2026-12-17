// Copyright © 2026 Intuit Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
// SPDX-License-Identifier: Apache-2.0

//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         campaignId: "campaign_id",
 *         feedbackId: "feedback_id"
 *     }
 */
export interface UpdateFeedbackCampaignsRequest {
    /** The unique id for the campaign. */
    campaignId: string;
    /** The unique id for the feedback message. */
    feedbackId: string;
    /** The block id for the editable block that the feedback addresses. */
    blockId?: number;
    /** The status of feedback. */
    isComplete?: boolean;
    /** The content of the feedback. */
    message?: string;
}
