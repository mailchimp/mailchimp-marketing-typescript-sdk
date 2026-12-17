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

export const ListWebhooksEvents: core.serialization.ObjectSchema<
    serializers.ListWebhooksEvents.Raw,
    Mailchimp.ListWebhooksEvents
> = core.serialization.object({
    campaign: core.serialization.boolean().optional(),
    cleaned: core.serialization.boolean().optional(),
    profile: core.serialization.boolean().optional(),
    subscribe: core.serialization.boolean().optional(),
    unsubscribe: core.serialization.boolean().optional(),
    upemail: core.serialization.boolean().optional(),
    smsSubscribe: core.serialization.property("sms_subscribe", core.serialization.boolean().optional()),
    smsUnsubscribe: core.serialization.property("sms_unsubscribe", core.serialization.boolean().optional()),
    upsms: core.serialization.boolean().optional(),
    smsCampaign: core.serialization.property("sms_campaign", core.serialization.boolean().optional()),
});

export declare namespace ListWebhooksEvents {
    export interface Raw {
        campaign?: boolean | null;
        cleaned?: boolean | null;
        profile?: boolean | null;
        subscribe?: boolean | null;
        unsubscribe?: boolean | null;
        upemail?: boolean | null;
        sms_subscribe?: boolean | null;
        sms_unsubscribe?: boolean | null;
        upsms?: boolean | null;
        sms_campaign?: boolean | null;
    }
}
