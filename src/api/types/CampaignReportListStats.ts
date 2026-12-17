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
 * The average campaign statistics for your list. This won't be present if we haven't calculated it yet for this list.
 */
export interface CampaignReportListStats {
    /** The average click rate (a percentage represented as a number between 0 and 100) per campaign for the list. */
    clickRate?: number;
    /** The average unique open rate (a percentage represented as a number between 0 and 100) per campaign for the list. */
    openRate?: number;
    /** The average unique open rate (a percentage represented as a number between 0 and 100) per campaign for the list, excluding opens from email clients that use proxies. */
    proxyExcludedOpenRate?: number;
    /** The average number of subscriptions per month for the list. */
    subRate?: number;
    /** The average number of unsubscriptions per month for the list. */
    unsubRate?: number;
}
