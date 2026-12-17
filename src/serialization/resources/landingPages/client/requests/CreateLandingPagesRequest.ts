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
import { CreateLandingPagesRequestTracking } from "../../types/CreateLandingPagesRequestTracking.js";
import { CreateLandingPagesRequestType } from "../../types/CreateLandingPagesRequestType.js";

export const CreateLandingPagesRequest: core.serialization.Schema<
    serializers.CreateLandingPagesRequest.Raw,
    Omit<Mailchimp.CreateLandingPagesRequest, "useDefaultList">
> = core.serialization.object({
    description: core.serialization.string().optional(),
    listId: core.serialization.property("list_id", core.serialization.string().optional()),
    name: core.serialization.string().optional(),
    storeId: core.serialization.property("store_id", core.serialization.string().optional()),
    templateId: core.serialization.property("template_id", core.serialization.number().optional()),
    title: core.serialization.string().optional(),
    tracking: CreateLandingPagesRequestTracking.optional(),
    type: CreateLandingPagesRequestType.optional(),
});

export declare namespace CreateLandingPagesRequest {
    export interface Raw {
        description?: string | null;
        list_id?: string | null;
        name?: string | null;
        store_id?: string | null;
        template_id?: number | null;
        title?: string | null;
        tracking?: CreateLandingPagesRequestTracking.Raw | null;
        type?: CreateLandingPagesRequestType.Raw | null;
    }
}
