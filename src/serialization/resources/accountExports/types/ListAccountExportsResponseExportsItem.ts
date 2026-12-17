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
import { ListAccountExportsResponseExportsItemLinksItem } from "./ListAccountExportsResponseExportsItemLinksItem.js";

export const ListAccountExportsResponseExportsItem: core.serialization.ObjectSchema<
    serializers.ListAccountExportsResponseExportsItem.Raw,
    Mailchimp.ListAccountExportsResponseExportsItem
> = core.serialization.object({
    links: core.serialization.property(
        "_links",
        core.serialization.list(ListAccountExportsResponseExportsItemLinksItem).optional(),
    ),
    downloadUrl: core.serialization.property("download_url", core.serialization.string().optional()),
    exportId: core.serialization.property("export_id", core.serialization.number().optional()),
    finished: core.serialization.date().optional(),
    sizeInBytes: core.serialization.property("size_in_bytes", core.serialization.number().optional()),
    started: core.serialization.date().optional(),
});

export declare namespace ListAccountExportsResponseExportsItem {
    export interface Raw {
        _links?: ListAccountExportsResponseExportsItemLinksItem.Raw[] | null;
        download_url?: string | null;
        export_id?: number | null;
        finished?: string | null;
        size_in_bytes?: number | null;
        started?: string | null;
    }
}
