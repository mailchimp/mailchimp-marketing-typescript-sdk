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
import { ListsPost } from "../../../types/ListsPost.js";
import { BatchSubscribeOrUnsubscribeListsResponseErrorsItem } from "./BatchSubscribeOrUnsubscribeListsResponseErrorsItem.js";
import { BatchSubscribeOrUnsubscribeListsResponseLinksItem } from "./BatchSubscribeOrUnsubscribeListsResponseLinksItem.js";

export const BatchSubscribeOrUnsubscribeListsResponse: core.serialization.ObjectSchema<
    serializers.BatchSubscribeOrUnsubscribeListsResponse.Raw,
    Mailchimp.BatchSubscribeOrUnsubscribeListsResponse
> = core.serialization.object({
    links: core.serialization.property(
        "_links",
        core.serialization.list(BatchSubscribeOrUnsubscribeListsResponseLinksItem).optional(),
    ),
    errorCount: core.serialization.property("error_count", core.serialization.number().optional()),
    errors: core.serialization.list(BatchSubscribeOrUnsubscribeListsResponseErrorsItem).optional(),
    newMembers: core.serialization.property("new_members", core.serialization.list(ListsPost).optional()),
    totalCreated: core.serialization.property("total_created", core.serialization.number().optional()),
    totalUpdated: core.serialization.property("total_updated", core.serialization.number().optional()),
    updatedMembers: core.serialization.property("updated_members", core.serialization.list(ListsPost).optional()),
});

export declare namespace BatchSubscribeOrUnsubscribeListsResponse {
    export interface Raw {
        _links?: BatchSubscribeOrUnsubscribeListsResponseLinksItem.Raw[] | null;
        error_count?: number | null;
        errors?: BatchSubscribeOrUnsubscribeListsResponseErrorsItem.Raw[] | null;
        new_members?: ListsPost.Raw[] | null;
        total_created?: number | null;
        total_updated?: number | null;
        updated_members?: ListsPost.Raw[] | null;
    }
}
