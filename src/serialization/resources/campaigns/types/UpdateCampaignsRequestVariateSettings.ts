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

import type * as Mailchimp from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { UpdateCampaignsRequestVariateSettingsSendTimesItem } from "./UpdateCampaignsRequestVariateSettingsSendTimesItem.js";
import { UpdateCampaignsRequestVariateSettingsWinnerCriteria } from "./UpdateCampaignsRequestVariateSettingsWinnerCriteria.js";

export const UpdateCampaignsRequestVariateSettings: core.serialization.ObjectSchema<
    serializers.UpdateCampaignsRequestVariateSettings.Raw,
    Mailchimp.UpdateCampaignsRequestVariateSettings
> = core.serialization.object({
    fromNames: core.serialization.property(
        "from_names",
        core.serialization.list(core.serialization.string()).optional(),
    ),
    replyToAddresses: core.serialization.property(
        "reply_to_addresses",
        core.serialization.list(core.serialization.string()).optional(),
    ),
    sendTimes: core.serialization.property(
        "send_times",
        core.serialization.list(UpdateCampaignsRequestVariateSettingsSendTimesItem).optional(),
    ),
    subjectLines: core.serialization.property(
        "subject_lines",
        core.serialization.list(core.serialization.string()).optional(),
    ),
    testSize: core.serialization.property("test_size", core.serialization.number().optional()),
    waitTime: core.serialization.property("wait_time", core.serialization.number().optional()),
    winnerCriteria: core.serialization.property(
        "winner_criteria",
        UpdateCampaignsRequestVariateSettingsWinnerCriteria.optional(),
    ),
});

export declare namespace UpdateCampaignsRequestVariateSettings {
    export interface Raw {
        from_names?: string[] | null;
        reply_to_addresses?: string[] | null;
        send_times?: UpdateCampaignsRequestVariateSettingsSendTimesItem.Raw[] | null;
        subject_lines?: string[] | null;
        test_size?: number | null;
        wait_time?: number | null;
        winner_criteria?: UpdateCampaignsRequestVariateSettingsWinnerCriteria.Raw | null;
    }
}
