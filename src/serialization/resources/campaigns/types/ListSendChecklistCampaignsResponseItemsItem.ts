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
import { ListSendChecklistCampaignsResponseItemsItemType } from "./ListSendChecklistCampaignsResponseItemsItemType.js";

export const ListSendChecklistCampaignsResponseItemsItem: core.serialization.ObjectSchema<
    serializers.ListSendChecklistCampaignsResponseItemsItem.Raw,
    Mailchimp.ListSendChecklistCampaignsResponseItemsItem
> = core.serialization.object({
    details: core.serialization.string().optional(),
    heading: core.serialization.string().optional(),
    id: core.serialization.number().optional(),
    type: ListSendChecklistCampaignsResponseItemsItemType.optional(),
});

export declare namespace ListSendChecklistCampaignsResponseItemsItem {
    export interface Raw {
        details?: string | null;
        heading?: string | null;
        id?: number | null;
        type?: ListSendChecklistCampaignsResponseItemsItemType.Raw | null;
    }
}
