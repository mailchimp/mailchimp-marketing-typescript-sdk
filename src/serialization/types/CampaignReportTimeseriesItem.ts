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

export const CampaignReportTimeseriesItem: core.serialization.ObjectSchema<
    serializers.CampaignReportTimeseriesItem.Raw,
    Mailchimp.CampaignReportTimeseriesItem
> = core.serialization.object({
    emailsSent: core.serialization.property("emails_sent", core.serialization.number().optional()),
    proxyExcludedUniqueOpens: core.serialization.property(
        "proxy_excluded_unique_opens",
        core.serialization.number().optional(),
    ),
    recipientsClicks: core.serialization.property("recipients_clicks", core.serialization.number().optional()),
    timestamp: core.serialization.date().optional(),
    uniqueOpens: core.serialization.property("unique_opens", core.serialization.number().optional()),
});

export declare namespace CampaignReportTimeseriesItem {
    export interface Raw {
        emails_sent?: number | null;
        proxy_excluded_unique_opens?: number | null;
        recipients_clicks?: number | null;
        timestamp?: string | null;
        unique_opens?: number | null;
    }
}
