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
 * Individuals who are currently or have been previously subscribed to this list, including members who have bounced or unsubscribed.
 */
export interface ListsSegmentsMembers {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListsSegmentsMembersLinksItem[];
    /** Email address for a subscriber. */
    emailAddress?: string;
    /** The list member's email client. */
    emailClient?: string;
    /** Type of email this member asked to get ('html' or 'text'). */
    emailType?: string;
    /** The contact's full name. */
    fullName?: string;
    /** The MD5 hash of the lowercase version of the list member's email address. */
    id?: string;
    /** The key of this object's properties is the ID of the interest in question. */
    interests?: Record<string, boolean>;
    /** The IP address the subscriber used to confirm their opt-in status. */
    ipOpt?: string;
    /** IP address the subscriber signed up from. */
    ipSignup?: string;
    /** If set/detected, the [subscriber's language](https://mailchimp.com/help/view-and-edit-contact-languages/). */
    language?: string;
    /** The date and time the member's info was last changed in ISO 8601 format. */
    lastChanged?: Date;
    /** The most recent Note added about this member. */
    lastNote?: Mailchimp.ListsSegmentsMembersLastNote;
    /** The list id. */
    listId?: string;
    /** Subscriber location information. */
    location?: Mailchimp.ListsSegmentsMembersLocation;
    /** Star rating for this member, between 1 and 5. */
    memberRating?: number;
    /** A dictionary of merge fields where the keys are the merge tags. See the [Merge Fields documentation](https://mailchimp.com/developer/marketing/docs/merge-fields/#structure) for more about the structure. */
    mergeFields?: Record<string, Mailchimp.ListsSegmentsMembersMergeFieldsValue>;
    /** Open and click rates for this subscriber. */
    stats?: Mailchimp.ListsSegmentsMembersStats;
    /** Subscriber's current status. */
    status?: Mailchimp.ListsSegmentsMembersStatus;
    /** The date and time the subscriber confirmed their opt-in status in ISO 8601 format. */
    timestampOpt?: Date;
    /** The date and time the subscriber signed up for the list in ISO 8601 format. */
    timestampSignup?: Date;
    /** An identifier for the address across all of Mailchimp. */
    uniqueEmailId?: string;
    /** [VIP status](https://mailchimp.com/help/designate-and-send-to-vip-contacts/) for subscriber. */
    vip?: boolean;
}
