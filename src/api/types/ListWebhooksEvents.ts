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

/**
 * The events that can trigger the webhook and whether they are enabled.
 */
export interface ListWebhooksEvents {
    /** Whether the webhook is triggered when a campaign is sent or cancelled. */
    campaign?: boolean;
    /** Whether the webhook is triggered when a subscriber's email address is cleaned from the list. */
    cleaned?: boolean;
    /** Whether the webhook is triggered when a contact's profile is updated. This includes email subscribers and SMS-only contacts [BETA]. */
    profile?: boolean;
    /** Whether the webhook is triggered when a list subscriber is added. */
    subscribe?: boolean;
    /** Whether the webhook is triggered when a list member unsubscribes. */
    unsubscribe?: boolean;
    /** Whether the webhook is triggered when a subscriber's email address is changed. */
    upemail?: boolean;
    /** [BETA] Whether the webhook is triggered when a contact subscribes to SMS. */
    smsSubscribe?: boolean;
    /** [BETA] Whether the webhook is triggered when a contact unsubscribes from SMS. */
    smsUnsubscribe?: boolean;
    /** [BETA] Whether the webhook is triggered when a contact's SMS phone number is updated. */
    upsms?: boolean;
    /** [BETA] Whether the webhook is triggered when an SMS campaign is sent. */
    smsCampaign?: boolean;
}
