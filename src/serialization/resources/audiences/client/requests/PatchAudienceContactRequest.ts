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

import type * as Mailchimp from "../../../../../api/index.js";
import * as core from "../../../../../core/index.js";
import type * as serializers from "../../../../index.js";
import { PatchAudienceContactRequestEmailChannel } from "../../types/PatchAudienceContactRequestEmailChannel.js";
import { PatchAudienceContactRequestMergeFieldsValue } from "../../types/PatchAudienceContactRequestMergeFieldsValue.js";
import { PatchAudienceContactRequestSmsChannel } from "../../types/PatchAudienceContactRequestSmsChannel.js";
import { PatchAudienceContactRequestTagsItem } from "../../types/PatchAudienceContactRequestTagsItem.js";

export const PatchAudienceContactRequest: core.serialization.Schema<
    serializers.PatchAudienceContactRequest.Raw,
    Omit<Mailchimp.PatchAudienceContactRequest, "audienceId" | "contactId" | "mergeFieldValidationMode" | "dataMode">
> = core.serialization.object({
    emailChannel: core.serialization.property("email_channel", PatchAudienceContactRequestEmailChannel.optional()),
    language: core.serialization.string().optional(),
    mergeFields: core.serialization.property(
        "merge_fields",
        core.serialization.record(core.serialization.string(), PatchAudienceContactRequestMergeFieldsValue).optional(),
    ),
    smsChannel: core.serialization.property("sms_channel", PatchAudienceContactRequestSmsChannel.optional()),
    tags: core.serialization.list(PatchAudienceContactRequestTagsItem).optional(),
});

export declare namespace PatchAudienceContactRequest {
    export interface Raw {
        email_channel?: PatchAudienceContactRequestEmailChannel.Raw | null;
        language?: string | null;
        merge_fields?: Record<string, PatchAudienceContactRequestMergeFieldsValue.Raw> | null;
        sms_channel?: PatchAudienceContactRequestSmsChannel.Raw | null;
        tags?: PatchAudienceContactRequestTagsItem.Raw[] | null;
    }
}
