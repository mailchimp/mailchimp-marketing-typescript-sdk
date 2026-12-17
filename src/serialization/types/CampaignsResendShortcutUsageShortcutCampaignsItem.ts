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
import { CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType } from "./CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType.js";
import { CampaignsResendShortcutUsageShortcutCampaignsItemStatus } from "./CampaignsResendShortcutUsageShortcutCampaignsItemStatus.js";

export const CampaignsResendShortcutUsageShortcutCampaignsItem: core.serialization.ObjectSchema<
    serializers.CampaignsResendShortcutUsageShortcutCampaignsItem.Raw,
    Mailchimp.CampaignsResendShortcutUsageShortcutCampaignsItem
> = core.serialization.object({
    id: core.serialization.string().optional(),
    sendTime: core.serialization.property("send_time", core.serialization.date().optional()),
    shortcutType: core.serialization.property(
        "shortcut_type",
        CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType.optional(),
    ),
    status: CampaignsResendShortcutUsageShortcutCampaignsItemStatus.optional(),
    webId: core.serialization.property("web_id", core.serialization.number().optional()),
});

export declare namespace CampaignsResendShortcutUsageShortcutCampaignsItem {
    export interface Raw {
        id?: string | null;
        send_time?: string | null;
        shortcut_type?: CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType.Raw | null;
        status?: CampaignsResendShortcutUsageShortcutCampaignsItemStatus.Raw | null;
        web_id?: number | null;
    }
}
