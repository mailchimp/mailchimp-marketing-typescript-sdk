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

export const CreateSmsCampaignsRequest: core.serialization.Schema<
    serializers.CreateSmsCampaignsRequest.Raw,
    Mailchimp.CreateSmsCampaignsRequest
> = core.serialization.object({
    name: core.serialization.string(),
    listId: core.serialization.property("list_id", core.serialization.number()),
    folderId: core.serialization.property("folder_id", core.serialization.string().optional()),
    segments: core.serialization.list(core.serialization.number()).optional(),
    excludedSegments: core.serialization.property(
        "excluded_segments",
        core.serialization.list(core.serialization.number()).optional(),
    ),
});

export declare namespace CreateSmsCampaignsRequest {
    export interface Raw {
        name: string;
        list_id: number;
        folder_id?: string | null;
        segments?: number[] | null;
        excluded_segments?: number[] | null;
    }
}
