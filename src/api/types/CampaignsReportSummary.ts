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
 * For sent campaigns, a summary of opens, clicks, and e-commerce data.
 */
export interface CampaignsReportSummary {
    /** The number of unique clicks divided by the total number of successful deliveries. */
    clickRate?: number;
    /** The total number of clicks for an campaign. */
    clicks?: number;
    /** E-Commerce stats for a campaign. */
    ecommerce?: Mailchimp.CampaignsReportSummaryEcommerce;
    /** The number of unique opens divided by the total number of successful deliveries. */
    openRate?: number;
    /** The total number of opens for a campaign. */
    opens?: number;
    /** The number of unique clicks. */
    subscriberClicks?: number;
    /** The number of unique opens. */
    uniqueOpens?: number;
}
