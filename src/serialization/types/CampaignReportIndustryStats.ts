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

export const CampaignReportIndustryStats: core.serialization.ObjectSchema<
    serializers.CampaignReportIndustryStats.Raw,
    Mailchimp.CampaignReportIndustryStats
> = core.serialization.object({
    abuseRate: core.serialization.property("abuse_rate", core.serialization.number().optional()),
    bounceRate: core.serialization.property("bounce_rate", core.serialization.number().optional()),
    clickRate: core.serialization.property("click_rate", core.serialization.number().optional()),
    openRate: core.serialization.property("open_rate", core.serialization.number().optional()),
    type: core.serialization.string().optional(),
    unopenRate: core.serialization.property("unopen_rate", core.serialization.number().optional()),
    unsubRate: core.serialization.property("unsub_rate", core.serialization.number().optional()),
});

export declare namespace CampaignReportIndustryStats {
    export interface Raw {
        abuse_rate?: number | null;
        bounce_rate?: number | null;
        click_rate?: number | null;
        open_rate?: number | null;
        type?: string | null;
        unopen_rate?: number | null;
        unsub_rate?: number | null;
    }
}
