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

import type * as Mailchimp from "../../../index.js";

/**
 * Information about the contact.
 */
export interface ListSurveyQuestionAnswersReportingResponseAnswersItemContact {
    /** URL for the contact's avatar or profile image. */
    avatarUrl?: string;
    /** Indicates whether a contact consents to 1:1 messaging. */
    consentsToOneToOneMessaging?: boolean;
    /** The ID of this contact. */
    contactId?: string;
    /** The contact's email address. */
    email?: string;
    /** The MD5 hash of the lowercase version of the list member's email address. */
    emailId?: string;
    /** The contact's full name. */
    fullName?: string;
    /** The contact's sms phone number. */
    phone?: string;
    /** The contact's current status. */
    status?: Mailchimp.ListSurveyQuestionAnswersReportingResponseAnswersItemContactStatus;
}
