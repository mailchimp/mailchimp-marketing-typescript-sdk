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

export const ListEepurlReportsResponseTwitterStatusesItem: core.serialization.ObjectSchema<
    serializers.ListEepurlReportsResponseTwitterStatusesItem.Raw,
    Mailchimp.ListEepurlReportsResponseTwitterStatusesItem
> = core.serialization.object({
    datetime: core.serialization.date().optional(),
    isRetweet: core.serialization.property("is_retweet", core.serialization.boolean().optional()),
    screenName: core.serialization.property("screen_name", core.serialization.string().optional()),
    status: core.serialization.string().optional(),
    statusId: core.serialization.property("status_id", core.serialization.string().optional()),
});

export declare namespace ListEepurlReportsResponseTwitterStatusesItem {
    export interface Raw {
        datetime?: string | null;
        is_retweet?: boolean | null;
        screen_name?: string | null;
        status?: string | null;
        status_id?: string | null;
    }
}
