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
import { ListAdviceReportsResponseAdviceItem } from "./ListAdviceReportsResponseAdviceItem.js";
import { ListAdviceReportsResponseLinksItem } from "./ListAdviceReportsResponseLinksItem.js";

export const ListAdviceReportsResponse: core.serialization.ObjectSchema<
    serializers.ListAdviceReportsResponse.Raw,
    Mailchimp.ListAdviceReportsResponse
> = core.serialization.object({
    links: core.serialization.property(
        "_links",
        core.serialization.list(ListAdviceReportsResponseLinksItem).optional(),
    ),
    advice: core.serialization.list(ListAdviceReportsResponseAdviceItem).optional(),
    campaignId: core.serialization.property("campaign_id", core.serialization.string().optional()),
    totalItems: core.serialization.property("total_items", core.serialization.number().optional()),
});

export declare namespace ListAdviceReportsResponse {
    export interface Raw {
        _links?: ListAdviceReportsResponseLinksItem.Raw[] | null;
        advice?: ListAdviceReportsResponseAdviceItem.Raw[] | null;
        campaign_id?: string | null;
        total_items?: number | null;
    }
}
