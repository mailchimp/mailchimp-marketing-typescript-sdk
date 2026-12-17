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
import { CampaignReportDeliveryStatusStatus } from "./CampaignReportDeliveryStatusStatus.js";

export const CampaignReportDeliveryStatus: core.serialization.ObjectSchema<
    serializers.CampaignReportDeliveryStatus.Raw,
    Mailchimp.CampaignReportDeliveryStatus
> = core.serialization.object({
    canCancel: core.serialization.property("can_cancel", core.serialization.boolean().optional()),
    emailsCanceled: core.serialization.property("emails_canceled", core.serialization.number().optional()),
    emailsSent: core.serialization.property("emails_sent", core.serialization.number().optional()),
    enabled: core.serialization.boolean().optional(),
    status: CampaignReportDeliveryStatusStatus.optional(),
});

export declare namespace CampaignReportDeliveryStatus {
    export interface Raw {
        can_cancel?: boolean | null;
        emails_canceled?: number | null;
        emails_sent?: number | null;
        enabled?: boolean | null;
        status?: CampaignReportDeliveryStatusStatus.Raw | null;
    }
}
