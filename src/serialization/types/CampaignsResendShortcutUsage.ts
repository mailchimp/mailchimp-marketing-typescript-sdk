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
import { CampaignsResendShortcutUsageOriginalCampaign } from "./CampaignsResendShortcutUsageOriginalCampaign.js";
import { CampaignsResendShortcutUsageShortcutCampaignsItem } from "./CampaignsResendShortcutUsageShortcutCampaignsItem.js";

export const CampaignsResendShortcutUsage: core.serialization.ObjectSchema<
    serializers.CampaignsResendShortcutUsage.Raw,
    Mailchimp.CampaignsResendShortcutUsage
> = core.serialization.object({
    originalCampaign: core.serialization.property(
        "original_campaign",
        CampaignsResendShortcutUsageOriginalCampaign.optional(),
    ),
    shortcutCampaigns: core.serialization.property(
        "shortcut_campaigns",
        core.serialization.list(CampaignsResendShortcutUsageShortcutCampaignsItem).optional(),
    ),
});

export declare namespace CampaignsResendShortcutUsage {
    export interface Raw {
        original_campaign?: CampaignsResendShortcutUsageOriginalCampaign.Raw | null;
        shortcut_campaigns?: CampaignsResendShortcutUsageShortcutCampaignsItem.Raw[] | null;
    }
}
