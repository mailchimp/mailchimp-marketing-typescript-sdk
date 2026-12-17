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
 * Updates on campaigns in the process of sending.
 */
export interface CampaignReportDeliveryStatus {
    /** Whether a campaign send can be canceled. */
    canCancel?: boolean;
    /** The total number of emails canceled for this campaign. */
    emailsCanceled?: number;
    /** The total number of emails confirmed sent for this campaign so far. */
    emailsSent?: number;
    /** Whether Campaign Delivery Status is enabled for this account and campaign. */
    enabled?: boolean;
    /** The current state of a campaign delivery. */
    status?: Mailchimp.CampaignReportDeliveryStatusStatus;
}
