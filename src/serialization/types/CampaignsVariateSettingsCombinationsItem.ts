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

export const CampaignsVariateSettingsCombinationsItem: core.serialization.ObjectSchema<
    serializers.CampaignsVariateSettingsCombinationsItem.Raw,
    Mailchimp.CampaignsVariateSettingsCombinationsItem
> = core.serialization.object({
    contentDescription: core.serialization.property("content_description", core.serialization.number().optional()),
    fromName: core.serialization.property("from_name", core.serialization.number().optional()),
    id: core.serialization.string().optional(),
    recipients: core.serialization.number().optional(),
    replyTo: core.serialization.property("reply_to", core.serialization.number().optional()),
    sendTime: core.serialization.property("send_time", core.serialization.number().optional()),
    subjectLine: core.serialization.property("subject_line", core.serialization.number().optional()),
});

export declare namespace CampaignsVariateSettingsCombinationsItem {
    export interface Raw {
        content_description?: number | null;
        from_name?: number | null;
        id?: string | null;
        recipients?: number | null;
        reply_to?: number | null;
        send_time?: number | null;
        subject_line?: number | null;
    }
}
