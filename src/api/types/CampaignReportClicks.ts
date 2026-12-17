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
 * An object describing the click activity for the campaign.
 */
export interface CampaignReportClicks {
    /** The number of unique clicks divided by the total number of successful deliveries. */
    clickRate?: number;
    /** The total number of clicks for the campaign. */
    clicksTotal?: number;
    /** The date and time of the last recorded click for the campaign in ISO 8601 format. */
    lastClick?: Date;
    /** The total number of unique clicks for links across a campaign. */
    uniqueClicks?: number;
    /** The total number of subscribers who clicked on a campaign. */
    uniqueSubscriberClicks?: number;
}
