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

export const LandingPageReportEcommerce: core.serialization.ObjectSchema<
    serializers.LandingPageReportEcommerce.Raw,
    Mailchimp.LandingPageReportEcommerce
> = core.serialization.object({
    averageOrderRevenue: core.serialization.property("average_order_revenue", core.serialization.number().optional()),
    currencyCode: core.serialization.property("currency_code", core.serialization.string().optional()),
    totalOrders: core.serialization.property("total_orders", core.serialization.number().optional()),
    totalRevenue: core.serialization.property("total_revenue", core.serialization.number().optional()),
});

export declare namespace LandingPageReportEcommerce {
    export interface Raw {
        average_order_revenue?: number | null;
        currency_code?: string | null;
        total_orders?: number | null;
        total_revenue?: number | null;
    }
}
