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

import type * as Mailchimp from "../index.js";

/**
 * A single SMS campaign.
 */
export interface SmsCampaign {
    /** A string that uniquely identifies this campaign. */
    id?: string;
    /** The ID used in the Mailchimp web application. */
    webId?: string;
    /** The name of the campaign. */
    name?: string;
    /** The current status of the campaign. */
    status?: string;
    /** The channel for this campaign (sms or whatsapp). */
    channel?: string;
    /** The numeric ID of the list associated with this campaign. */
    listId?: number;
    /** The number of recipients for this campaign. */
    recipientCount?: number;
    /** The date and time the campaign was created. */
    createTime?: Date;
    /** The date and time the campaign is scheduled to send. */
    sendTime?: Date;
    /** The date and time the campaign was last updated. */
    updatedAt?: Date;
    /** The date and time the campaign will stop sending in ISO 8601 format. */
    expireTime?: Date;
    /** Whether the campaign is configured to send immediately. */
    isSendNow?: boolean;
    /** The ID of the folder this campaign is in. */
    folderId?: string;
    /** The segment IDs used to target recipients for this campaign. */
    segments?: number[];
    /** The segment IDs excluded from receiving this campaign. */
    excludedSegments?: number[];
    /** The campaign's targeting with each segment's type. `regular` covers tags and saved segments; `advanced` covers advanced segments. Segment IDs alone cannot distinguish the two. Returned when you get or update a single campaign. Omitted from list and create responses, for campaigns that send to the whole audience, and for older campaigns saved before segment types were recorded. Read-only: `PATCH` takes `segments` and `excluded_segments`, keeps the type of IDs already on the campaign, and adds new IDs (and IDs on older campaigns) as `regular`. */
    campaignSegments?: Mailchimp.SmsCampaignCampaignSegments;
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.SmsCampaignLinksItem[];
}
