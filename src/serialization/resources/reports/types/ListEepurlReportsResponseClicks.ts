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
import { ListEepurlReportsResponseClicksLocationsItem } from "./ListEepurlReportsResponseClicksLocationsItem.js";

export const ListEepurlReportsResponseClicks: core.serialization.ObjectSchema<
    serializers.ListEepurlReportsResponseClicks.Raw,
    Mailchimp.ListEepurlReportsResponseClicks
> = core.serialization.object({
    clicks: core.serialization.number().optional(),
    firstClick: core.serialization.property("first_click", core.serialization.date().optional()),
    lastClick: core.serialization.property("last_click", core.serialization.date().optional()),
    locations: core.serialization.list(ListEepurlReportsResponseClicksLocationsItem).optional(),
});

export declare namespace ListEepurlReportsResponseClicks {
    export interface Raw {
        clicks?: number | null;
        first_click?: string | null;
        last_click?: string | null;
        locations?: ListEepurlReportsResponseClicksLocationsItem.Raw[] | null;
    }
}
