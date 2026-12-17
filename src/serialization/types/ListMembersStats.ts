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
import { ListMembersStatsEcommerceData } from "./ListMembersStatsEcommerceData.js";

export const ListMembersStats: core.serialization.ObjectSchema<
    serializers.ListMembersStats.Raw,
    Mailchimp.ListMembersStats
> = core.serialization.object({
    avgClickRate: core.serialization.property("avg_click_rate", core.serialization.number().optional()),
    avgOpenRate: core.serialization.property("avg_open_rate", core.serialization.number().optional()),
    ecommerceData: core.serialization.property("ecommerce_data", ListMembersStatsEcommerceData.optional()),
});

export declare namespace ListMembersStats {
    export interface Raw {
        avg_click_rate?: number | null;
        avg_open_rate?: number | null;
        ecommerce_data?: ListMembersStatsEcommerceData.Raw | null;
    }
}
