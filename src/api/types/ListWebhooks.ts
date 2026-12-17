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

import type * as Mailchimp from "../index.js";

/**
 * Webhook configured for the given list.
 */
export interface ListWebhooks {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListWebhooksLinksItem[];
    /** The events that can trigger the webhook and whether they are enabled. */
    events?: Mailchimp.ListWebhooksEvents;
    /** An string that uniquely identifies this webhook. */
    id?: string;
    /** The unique id for the list. */
    listId?: string;
    /** Whether outbound deliveries are HMAC-signed. */
    signingEnabled?: boolean;
    /** The possible sources of any events that can trigger the webhook and whether they are enabled. */
    sources?: Mailchimp.ListWebhooksSources;
    /** A valid URL for the Webhook. */
    url?: string;
}
