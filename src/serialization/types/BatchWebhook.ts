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
import { BatchWebhookLinksItemItem } from "./BatchWebhookLinksItemItem.js";

export const BatchWebhook: core.serialization.ObjectSchema<serializers.BatchWebhook.Raw, Mailchimp.BatchWebhook> =
    core.serialization.object({
        links: core.serialization.property(
            "_links",
            core.serialization.list(core.serialization.list(BatchWebhookLinksItemItem)).optional(),
        ),
        enabled: core.serialization.boolean().optional(),
        id: core.serialization.string().optional(),
        signingEnabled: core.serialization.property("signing_enabled", core.serialization.boolean().optional()),
        url: core.serialization.string().optional(),
    });

export declare namespace BatchWebhook {
    export interface Raw {
        _links?: BatchWebhookLinksItemItem.Raw[][] | null;
        enabled?: boolean | null;
        id?: string | null;
        signing_enabled?: boolean | null;
        url?: string | null;
    }
}
