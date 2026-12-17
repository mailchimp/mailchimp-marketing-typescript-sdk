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

export const EmailActivityActivityItem: core.serialization.ObjectSchema<
    serializers.EmailActivityActivityItem.Raw,
    Mailchimp.EmailActivityActivityItem
> = core.serialization.object({
    action: core.serialization.string().optional(),
    ip: core.serialization.string().optional(),
    timestamp: core.serialization.date().optional(),
    type: core.serialization.string().optional(),
    url: core.serialization.string().optional(),
});

export declare namespace EmailActivityActivityItem {
    export interface Raw {
        action?: string | null;
        ip?: string | null;
        timestamp?: string | null;
        type?: string | null;
        url?: string | null;
    }
}
