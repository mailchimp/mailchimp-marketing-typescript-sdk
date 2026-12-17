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
import { AudiencesContactSmsChannelEffectiveSubscriptionStatus } from "./AudiencesContactSmsChannelEffectiveSubscriptionStatus.js";
import { AudiencesContactSmsChannelMarketingConsent } from "./AudiencesContactSmsChannelMarketingConsent.js";
import { AudiencesContactSmsChannelSource } from "./AudiencesContactSmsChannelSource.js";

export const AudiencesContactSmsChannel: core.serialization.ObjectSchema<
    serializers.AudiencesContactSmsChannel.Raw,
    Mailchimp.AudiencesContactSmsChannel
> = core.serialization.object({
    effectiveSubscriptionStatus: core.serialization.property(
        "effective_subscription_status",
        AudiencesContactSmsChannelEffectiveSubscriptionStatus.optional(),
    ),
    marketingConsent: core.serialization.property(
        "marketing_consent",
        AudiencesContactSmsChannelMarketingConsent.optional(),
    ),
    smsPhone: core.serialization.property("sms_phone", core.serialization.string().optional()),
    source: AudiencesContactSmsChannelSource.optional(),
    hashedSmsPhone: core.serialization.property("hashed_sms_phone", core.serialization.string().optional()),
});

export declare namespace AudiencesContactSmsChannel {
    export interface Raw {
        effective_subscription_status?: AudiencesContactSmsChannelEffectiveSubscriptionStatus.Raw | null;
        marketing_consent?: AudiencesContactSmsChannelMarketingConsent.Raw | null;
        sms_phone?: string | null;
        source?: AudiencesContactSmsChannelSource.Raw | null;
        hashed_sms_phone?: string | null;
    }
}
