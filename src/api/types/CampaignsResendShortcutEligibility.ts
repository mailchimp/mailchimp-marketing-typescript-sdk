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
 * Determines if the campaign qualifies for the Campaign Resend Shortcuts. Only included when query parameter `include_resend_shortcuts` is `true`.
 */
export interface CampaignsResendShortcutEligibility {
    /** Determines if the campaign qualifies to be resent to new subscribers. */
    toNewSubscribers?: Mailchimp.CampaignsResendShortcutEligibilityToNewSubscribers;
    /** Determines if the campaign qualifies to be resent to non-clickers. */
    toNonClickers?: Mailchimp.CampaignsResendShortcutEligibilityToNonClickers;
    /** Determines if the campaign qualifies to be resent to non-openers. */
    toNonOpeners?: Mailchimp.CampaignsResendShortcutEligibilityToNonOpeners;
    /** Determines if the campaign qualifies to be resent to non-purchasers. */
    toNonPurchasers?: Mailchimp.CampaignsResendShortcutEligibilityToNonPurchasers;
}
