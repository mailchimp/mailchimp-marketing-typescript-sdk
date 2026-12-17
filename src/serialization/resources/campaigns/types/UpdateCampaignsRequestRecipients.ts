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
import { UpdateCampaignsRequestRecipientsSegmentOpts } from "./UpdateCampaignsRequestRecipientsSegmentOpts.js";
import { UpdateCampaignsRequestRecipientsSegments } from "./UpdateCampaignsRequestRecipientsSegments.js";

export const UpdateCampaignsRequestRecipients: core.serialization.ObjectSchema<
    serializers.UpdateCampaignsRequestRecipients.Raw,
    Mailchimp.UpdateCampaignsRequestRecipients
> = core.serialization.object({
    listId: core.serialization.property("list_id", core.serialization.string().optional()),
    segmentOpts: core.serialization.property("segment_opts", UpdateCampaignsRequestRecipientsSegmentOpts.optional()),
    segments: UpdateCampaignsRequestRecipientsSegments.optional(),
});

export declare namespace UpdateCampaignsRequestRecipients {
    export interface Raw {
        list_id?: string | null;
        segment_opts?: UpdateCampaignsRequestRecipientsSegmentOpts.Raw | null;
        segments?: UpdateCampaignsRequestRecipientsSegments.Raw | null;
    }
}
