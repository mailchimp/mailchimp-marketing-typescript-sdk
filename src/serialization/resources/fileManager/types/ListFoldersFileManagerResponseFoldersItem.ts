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
import { ListFoldersFileManagerResponseFoldersItemLinksItem } from "./ListFoldersFileManagerResponseFoldersItemLinksItem.js";

export const ListFoldersFileManagerResponseFoldersItem: core.serialization.ObjectSchema<
    serializers.ListFoldersFileManagerResponseFoldersItem.Raw,
    Mailchimp.ListFoldersFileManagerResponseFoldersItem
> = core.serialization.object({
    links: core.serialization.property(
        "_links",
        core.serialization.list(ListFoldersFileManagerResponseFoldersItemLinksItem).optional(),
    ),
    createdAt: core.serialization.property("created_at", core.serialization.date().optional()),
    createdBy: core.serialization.property("created_by", core.serialization.string().optional()),
    fileCount: core.serialization.property("file_count", core.serialization.number().optional()),
    id: core.serialization.number().optional(),
    name: core.serialization.string().optional(),
});

export declare namespace ListFoldersFileManagerResponseFoldersItem {
    export interface Raw {
        _links?: ListFoldersFileManagerResponseFoldersItemLinksItem.Raw[] | null;
        created_at?: string | null;
        created_by?: string | null;
        file_count?: number | null;
        id?: number | null;
        name?: string | null;
    }
}
