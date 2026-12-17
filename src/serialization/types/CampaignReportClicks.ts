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

export const CampaignReportClicks: core.serialization.ObjectSchema<
    serializers.CampaignReportClicks.Raw,
    Mailchimp.CampaignReportClicks
> = core.serialization.object({
    clickRate: core.serialization.property("click_rate", core.serialization.number().optional()),
    clicksTotal: core.serialization.property("clicks_total", core.serialization.number().optional()),
    lastClick: core.serialization.property("last_click", core.serialization.date().optional()),
    uniqueClicks: core.serialization.property("unique_clicks", core.serialization.number().optional()),
    uniqueSubscriberClicks: core.serialization.property(
        "unique_subscriber_clicks",
        core.serialization.number().optional(),
    ),
});

export declare namespace CampaignReportClicks {
    export interface Raw {
        click_rate?: number | null;
        clicks_total?: number | null;
        last_click?: string | null;
        unique_clicks?: number | null;
        unique_subscriber_clicks?: number | null;
    }
}
