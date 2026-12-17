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

import type * as Mailchimp from "../../../index.js";

/**
 * A specific feedback message from a specific campaign.
 */
export interface ListFeedbackCampaignsResponseFeedbackItem {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListFeedbackCampaignsResponseFeedbackItemLinksItem[];
    /** The block id for the editable block that the feedback addresses. */
    blockId?: number;
    /** The unique id for the campaign. */
    campaignId?: string;
    /** The date and time the feedback item was created in ISO 8601 format. */
    createdAt?: Date;
    /** The login name of the user who created the feedback. */
    createdBy?: string;
    /** The individual id for the feedback item. */
    feedbackId?: number;
    /** The status of feedback. */
    isComplete?: boolean;
    /** The content of the feedback. */
    message: string;
    /** If a reply, the id of the parent feedback item. */
    parentId?: number;
    /** The source of the feedback. */
    source?: Mailchimp.ListFeedbackCampaignsResponseFeedbackItemSource;
    /** The date and time the feedback was last updated in ISO 8601 format. */
    updatedAt?: Date;
}
