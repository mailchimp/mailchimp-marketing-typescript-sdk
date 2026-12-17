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
 * An object describing the open activity for the campaign.
 */
export interface CampaignReportOpens {
    /** The date and time of the last recorded open in ISO 8601 format. */
    lastOpen?: Date;
    /** The number of unique opens for a campaign divided by the total number of successful deliveries. */
    openRate?: number;
    /** The total number of opens for a campaign. */
    opensTotal?: number;
    /** The average unique open rate for a campaign, excluding opens from email clients that use proxies. */
    proxyExcludedOpenRate?: number;
    /** The total number of opens for a campaign, excluding opens from email clients that use proxies. */
    proxyExcludedOpens?: number;
    /** The total number of unique opens for a campaign, excluding opens from email clients that use proxies. */
    proxyExcludedUniqueOpens?: number;
    /** The total number of unique opens for a campaign. */
    uniqueOpens?: number;
}
