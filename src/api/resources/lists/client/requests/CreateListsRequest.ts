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

import type * as Mailchimp from "../../../../index.js";

/**
 * @example
 *     {
 *         campaignDefaults: {
 *             fromEmail: "from_email",
 *             fromName: "from_name",
 *             language: "language",
 *             subject: "subject"
 *         },
 *         contact: {
 *             address1: "address1",
 *             city: "city",
 *             company: "company",
 *             country: "country"
 *         },
 *         emailTypeOption: true,
 *         name: "name",
 *         permissionReminder: "permission_reminder"
 *     }
 */
export interface CreateListsRequest {
    /** [Default values for campaigns](https://mailchimp.com/help/edit-your-emails-subject-preview-text-from-name-or-from-email-address/) created for this list. */
    campaignDefaults: Mailchimp.CreateListsRequestCampaignDefaults;
    /** [Contact information displayed in campaign footers](https://mailchimp.com/help/about-campaign-footers/) to comply with international spam laws. */
    contact: Mailchimp.CreateListsRequestContact;
    /** Whether or not to require the subscriber to confirm subscription via email. */
    doubleOptin?: boolean;
    /** Whether the list supports [multiple formats for emails](https://mailchimp.com/help/audience-settings-and-defaults/). When set to `true`, subscribers can choose whether they want to receive HTML or plain-text emails. When set to `false`, subscribers will receive HTML emails, with a plain-text alternative backup. */
    emailTypeOption: boolean;
    /** Whether or not the list has marketing permissions (eg. GDPR) enabled. */
    marketingPermissions?: boolean;
    /** The name of the list. */
    name: string;
    /** The email address to send [subscribe notifications](https://mailchimp.com/help/change-subscribe-and-unsubscribe-notifications/) to. */
    notifyOnSubscribe?: string;
    /** The email address to send [unsubscribe notifications](https://mailchimp.com/help/change-subscribe-and-unsubscribe-notifications/) to. */
    notifyOnUnsubscribe?: string;
    /** The [permission reminder](https://mailchimp.com/help/edit-the-permission-reminder/) for the list. */
    permissionReminder: string;
    /** Whether campaigns for this list use the [Archive Bar](https://mailchimp.com/help/about-email-campaign-archives-and-pages/) in archives by default. */
    useArchiveBar?: boolean;
}
