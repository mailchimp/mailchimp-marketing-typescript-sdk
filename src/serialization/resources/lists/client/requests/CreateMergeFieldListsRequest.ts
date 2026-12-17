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
import { CreateMergeFieldListsRequestOptions } from "../../types/CreateMergeFieldListsRequestOptions.js";
import { CreateMergeFieldListsRequestType } from "../../types/CreateMergeFieldListsRequestType.js";

export const CreateMergeFieldListsRequest: core.serialization.Schema<
    serializers.CreateMergeFieldListsRequest.Raw,
    Omit<Mailchimp.CreateMergeFieldListsRequest, "listId">
> = core.serialization.object({
    defaultValue: core.serialization.property("default_value", core.serialization.string().optional()),
    displayOrder: core.serialization.property("display_order", core.serialization.number().optional()),
    helpText: core.serialization.property("help_text", core.serialization.string().optional()),
    name: core.serialization.string(),
    options: CreateMergeFieldListsRequestOptions.optional(),
    public: core.serialization.boolean().optional(),
    required: core.serialization.boolean().optional(),
    tag: core.serialization.string().optional(),
    type: CreateMergeFieldListsRequestType,
});

export declare namespace CreateMergeFieldListsRequest {
    export interface Raw {
        default_value?: string | null;
        display_order?: number | null;
        help_text?: string | null;
        name: string;
        options?: CreateMergeFieldListsRequestOptions.Raw | null;
        public?: boolean | null;
        required?: boolean | null;
        tag?: string | null;
        type: CreateMergeFieldListsRequestType.Raw;
    }
}
