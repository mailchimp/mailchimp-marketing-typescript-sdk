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

export const CampaignReportOpens: core.serialization.ObjectSchema<
    serializers.CampaignReportOpens.Raw,
    Mailchimp.CampaignReportOpens
> = core.serialization.object({
    lastOpen: core.serialization.property("last_open", core.serialization.date().optional()),
    openRate: core.serialization.property("open_rate", core.serialization.number().optional()),
    opensTotal: core.serialization.property("opens_total", core.serialization.number().optional()),
    proxyExcludedOpenRate: core.serialization.property(
        "proxy_excluded_open_rate",
        core.serialization.number().optional(),
    ),
    proxyExcludedOpens: core.serialization.property("proxy_excluded_opens", core.serialization.number().optional()),
    proxyExcludedUniqueOpens: core.serialization.property(
        "proxy_excluded_unique_opens",
        core.serialization.number().optional(),
    ),
    uniqueOpens: core.serialization.property("unique_opens", core.serialization.number().optional()),
});

export declare namespace CampaignReportOpens {
    export interface Raw {
        last_open?: string | null;
        open_rate?: number | null;
        opens_total?: number | null;
        proxy_excluded_open_rate?: number | null;
        proxy_excluded_opens?: number | null;
        proxy_excluded_unique_opens?: number | null;
        unique_opens?: number | null;
    }
}
