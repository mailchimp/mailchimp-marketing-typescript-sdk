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
 * A specific note for a specific member.
 */
export interface MemberNotes {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.MemberNotesLinksItem[];
    /** As Mailchimp evolves beyond email, you may eventually have contacts without email addresses. While the `email_id` is the MD5 hash of their email address, this `contact_id` is agnostic of contact’s inclusion of an email address. */
    contactId?: string;
    /** The date and time the note was created in ISO 8601 format. */
    createdAt?: Date;
    /** The author of the note. */
    createdBy?: string;
    /** The MD5 hash of the lowercase version of the list member's email address. */
    emailId?: string;
    /** The note id. */
    id?: number;
    /** The unique id for the list. */
    listId?: string;
    /** The content of the note. */
    note?: string;
    /** The date and time the note was last updated in ISO 8601 format. */
    updatedAt?: Date;
}
