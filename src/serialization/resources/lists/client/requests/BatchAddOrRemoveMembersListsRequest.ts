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

export const BatchAddOrRemoveMembersListsRequest: core.serialization.Schema<
    serializers.BatchAddOrRemoveMembersListsRequest.Raw,
    Omit<Mailchimp.BatchAddOrRemoveMembersListsRequest, "listId" | "segmentId">
> = core.serialization.object({
    membersToAdd: core.serialization.property(
        "members_to_add",
        core.serialization.list(core.serialization.string()).optional(),
    ),
    membersToRemove: core.serialization.property(
        "members_to_remove",
        core.serialization.list(core.serialization.string()).optional(),
    ),
});

export declare namespace BatchAddOrRemoveMembersListsRequest {
    export interface Raw {
        members_to_add?: string[] | null;
        members_to_remove?: string[] | null;
    }
}
