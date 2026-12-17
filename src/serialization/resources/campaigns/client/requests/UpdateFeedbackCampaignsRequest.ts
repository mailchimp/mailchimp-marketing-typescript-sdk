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

export const UpdateFeedbackCampaignsRequest: core.serialization.Schema<
    serializers.UpdateFeedbackCampaignsRequest.Raw,
    Omit<Mailchimp.UpdateFeedbackCampaignsRequest, "campaignId" | "feedbackId">
> = core.serialization.object({
    blockId: core.serialization.property("block_id", core.serialization.number().optional()),
    isComplete: core.serialization.property("is_complete", core.serialization.boolean().optional()),
    message: core.serialization.string().optional(),
});

export declare namespace UpdateFeedbackCampaignsRequest {
    export interface Raw {
        block_id?: number | null;
        is_complete?: boolean | null;
        message?: string | null;
    }
}
