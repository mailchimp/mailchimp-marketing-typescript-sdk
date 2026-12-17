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
import { ListSendChecklistCampaignsResponseItemsItem } from "./ListSendChecklistCampaignsResponseItemsItem.js";
import { ListSendChecklistCampaignsResponseLinksItem } from "./ListSendChecklistCampaignsResponseLinksItem.js";

export const ListSendChecklistCampaignsResponse: core.serialization.ObjectSchema<
    serializers.ListSendChecklistCampaignsResponse.Raw,
    Mailchimp.ListSendChecklistCampaignsResponse
> = core.serialization.object({
    links: core.serialization.property(
        "_links",
        core.serialization.list(ListSendChecklistCampaignsResponseLinksItem).optional(),
    ),
    isReady: core.serialization.property("is_ready", core.serialization.boolean().optional()),
    items: core.serialization.list(ListSendChecklistCampaignsResponseItemsItem).optional(),
});

export declare namespace ListSendChecklistCampaignsResponse {
    export interface Raw {
        _links?: ListSendChecklistCampaignsResponseLinksItem.Raw[] | null;
        is_ready?: boolean | null;
        items?: ListSendChecklistCampaignsResponseItemsItem.Raw[] | null;
    }
}
