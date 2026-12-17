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

import type * as Mailchimp from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { CampaignsResendShortcutEligibilityToNewSubscribers } from "./CampaignsResendShortcutEligibilityToNewSubscribers.js";
import { CampaignsResendShortcutEligibilityToNonClickers } from "./CampaignsResendShortcutEligibilityToNonClickers.js";
import { CampaignsResendShortcutEligibilityToNonOpeners } from "./CampaignsResendShortcutEligibilityToNonOpeners.js";
import { CampaignsResendShortcutEligibilityToNonPurchasers } from "./CampaignsResendShortcutEligibilityToNonPurchasers.js";

export const CampaignsResendShortcutEligibility: core.serialization.ObjectSchema<
    serializers.CampaignsResendShortcutEligibility.Raw,
    Mailchimp.CampaignsResendShortcutEligibility
> = core.serialization.object({
    toNewSubscribers: core.serialization.property(
        "to_new_subscribers",
        CampaignsResendShortcutEligibilityToNewSubscribers.optional(),
    ),
    toNonClickers: core.serialization.property(
        "to_non_clickers",
        CampaignsResendShortcutEligibilityToNonClickers.optional(),
    ),
    toNonOpeners: core.serialization.property(
        "to_non_openers",
        CampaignsResendShortcutEligibilityToNonOpeners.optional(),
    ),
    toNonPurchasers: core.serialization.property(
        "to_non_purchasers",
        CampaignsResendShortcutEligibilityToNonPurchasers.optional(),
    ),
});

export declare namespace CampaignsResendShortcutEligibility {
    export interface Raw {
        to_new_subscribers?: CampaignsResendShortcutEligibilityToNewSubscribers.Raw | null;
        to_non_clickers?: CampaignsResendShortcutEligibilityToNonClickers.Raw | null;
        to_non_openers?: CampaignsResendShortcutEligibilityToNonOpeners.Raw | null;
        to_non_purchasers?: CampaignsResendShortcutEligibilityToNonPurchasers.Raw | null;
    }
}
