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
import { ListChimpChatterActivityFeedResponseChimpChatterItemType } from "./ListChimpChatterActivityFeedResponseChimpChatterItemType.js";

export const ListChimpChatterActivityFeedResponseChimpChatterItem: core.serialization.ObjectSchema<
    serializers.ListChimpChatterActivityFeedResponseChimpChatterItem.Raw,
    Mailchimp.ListChimpChatterActivityFeedResponseChimpChatterItem
> = core.serialization.object({
    campaignId: core.serialization.property("campaign_id", core.serialization.string().optional()),
    listId: core.serialization.property("list_id", core.serialization.string().optional()),
    message: core.serialization.string().optional(),
    title: core.serialization.string().optional(),
    type: ListChimpChatterActivityFeedResponseChimpChatterItemType.optional(),
    updateTime: core.serialization.property("update_time", core.serialization.date().optional()),
    url: core.serialization.string().optional(),
});

export declare namespace ListChimpChatterActivityFeedResponseChimpChatterItem {
    export interface Raw {
        campaign_id?: string | null;
        list_id?: string | null;
        message?: string | null;
        title?: string | null;
        type?: ListChimpChatterActivityFeedResponseChimpChatterItemType.Raw | null;
        update_time?: string | null;
        url?: string | null;
    }
}
