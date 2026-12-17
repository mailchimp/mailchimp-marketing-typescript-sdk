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
import { UpsertContentSmsCampaignsRequestMediaItem } from "../../types/UpsertContentSmsCampaignsRequestMediaItem.js";

export const UpsertContentSmsCampaignsRequest: core.serialization.Schema<
    serializers.UpsertContentSmsCampaignsRequest.Raw,
    Omit<Mailchimp.UpsertContentSmsCampaignsRequest, "smsCampaignId">
> = core.serialization.object({
    messageBody: core.serialization.property("message_body", core.serialization.string()),
    media: core.serialization.list(UpsertContentSmsCampaignsRequestMediaItem).optional(),
});

export declare namespace UpsertContentSmsCampaignsRequest {
    export interface Raw {
        message_body: string;
        media?: UpsertContentSmsCampaignsRequestMediaItem.Raw[] | null;
    }
}
