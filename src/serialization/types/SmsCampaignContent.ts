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
import { SmsCampaignContentLinksItem } from "./SmsCampaignContentLinksItem.js";
import { SmsCampaignContentMediaItem } from "./SmsCampaignContentMediaItem.js";
import { SmsCampaignContentProperties } from "./SmsCampaignContentProperties.js";
import { SmsCampaignContentSource } from "./SmsCampaignContentSource.js";

export const SmsCampaignContent: core.serialization.ObjectSchema<
    serializers.SmsCampaignContent.Raw,
    Mailchimp.SmsCampaignContent
> = core.serialization.object({
    messageBody: core.serialization.property("message_body", core.serialization.string().optional()),
    estimatedSegments: core.serialization.property("estimated_segments", core.serialization.number().optional()),
    mergeFields: core.serialization.property(
        "merge_fields",
        core.serialization.list(core.serialization.string()).optional(),
    ),
    media: core.serialization.list(SmsCampaignContentMediaItem).optional(),
    source: SmsCampaignContentSource.optional(),
    properties: SmsCampaignContentProperties.optional(),
    links: core.serialization.property("_links", core.serialization.list(SmsCampaignContentLinksItem).optional()),
});

export declare namespace SmsCampaignContent {
    export interface Raw {
        message_body?: string | null;
        estimated_segments?: number | null;
        merge_fields?: string[] | null;
        media?: SmsCampaignContentMediaItem.Raw[] | null;
        source?: SmsCampaignContentSource.Raw | null;
        properties?: SmsCampaignContentProperties.Raw | null;
        _links?: SmsCampaignContentLinksItem.Raw[] | null;
    }
}
