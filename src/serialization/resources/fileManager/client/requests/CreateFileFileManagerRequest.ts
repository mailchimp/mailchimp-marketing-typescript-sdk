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

export const CreateFileFileManagerRequest: core.serialization.Schema<
    serializers.CreateFileFileManagerRequest.Raw,
    Mailchimp.CreateFileFileManagerRequest
> = core.serialization.object({
    fileData: core.serialization.property("file_data", core.serialization.string()),
    folderId: core.serialization.property("folder_id", core.serialization.number().optional()),
    name: core.serialization.string(),
});

export declare namespace CreateFileFileManagerRequest {
    export interface Raw {
        file_data: string;
        folder_id?: number | null;
        name: string;
    }
}
