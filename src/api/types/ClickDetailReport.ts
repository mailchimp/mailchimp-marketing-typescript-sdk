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
 * A report of links clicked in a specific campaign.
 */
export interface ClickDetailReport {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ClickDetailReportLinksItem[];
    /** A breakdown of clicks by different groups of an A/B Split campaign. Does not return information about Multivariate Campaigns. */
    abSplit?: Mailchimp.ClickDetailReportAbSplit;
    /** The campaign id. */
    campaignId?: string;
    /** The percentage of total clicks a link generated for a campaign. */
    clickPercentage?: number;
    /** The unique id for the link. */
    id?: string;
    /** The date and time for the last recorded click for a link in ISO 8601 format. */
    lastClick?: Date;
    /** The number of total clicks for a link. */
    totalClicks?: number;
    /** The percentage of unique clicks a link generated for a campaign. */
    uniqueClickPercentage?: number;
    /** Number of unique clicks for a link. */
    uniqueClicks?: number;
    /** The URL for the link in the campaign. */
    url?: string;
}
