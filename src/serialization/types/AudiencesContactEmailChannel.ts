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
import { AudiencesContactEmailChannelEffectiveSubscriptionStatus } from "./AudiencesContactEmailChannelEffectiveSubscriptionStatus.js";
import { AudiencesContactEmailChannelMarketingConsent } from "./AudiencesContactEmailChannelMarketingConsent.js";
import { AudiencesContactEmailChannelSource } from "./AudiencesContactEmailChannelSource.js";

export const AudiencesContactEmailChannel: core.serialization.ObjectSchema<
    serializers.AudiencesContactEmailChannel.Raw,
    Mailchimp.AudiencesContactEmailChannel
> = core.serialization.object({
    effectiveSubscriptionStatus: core.serialization.property(
        "effective_subscription_status",
        AudiencesContactEmailChannelEffectiveSubscriptionStatus.optional(),
    ),
    email: core.serialization.string().optional(),
    hashedEmail: core.serialization.property("hashed_email", core.serialization.string().optional()),
    marketingConsent: core.serialization.property(
        "marketing_consent",
        AudiencesContactEmailChannelMarketingConsent.optional(),
    ),
    source: AudiencesContactEmailChannelSource.optional(),
});

export declare namespace AudiencesContactEmailChannel {
    export interface Raw {
        effective_subscription_status?: AudiencesContactEmailChannelEffectiveSubscriptionStatus.Raw | null;
        email?: string | null;
        hashed_email?: string | null;
        marketing_consent?: AudiencesContactEmailChannelMarketingConsent.Raw | null;
        source?: AudiencesContactEmailChannelSource.Raw | null;
    }
}
