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

import type * as Mailchimp from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { ListSurveyQuestionAnswersReportingResponseAnswersItemContactStatus } from "./ListSurveyQuestionAnswersReportingResponseAnswersItemContactStatus.js";

export const ListSurveyQuestionAnswersReportingResponseAnswersItemContact: core.serialization.ObjectSchema<
    serializers.ListSurveyQuestionAnswersReportingResponseAnswersItemContact.Raw,
    Mailchimp.ListSurveyQuestionAnswersReportingResponseAnswersItemContact
> = core.serialization.object({
    avatarUrl: core.serialization.property("avatar_url", core.serialization.string().optional()),
    consentsToOneToOneMessaging: core.serialization.property(
        "consents_to_one_to_one_messaging",
        core.serialization.boolean().optional(),
    ),
    contactId: core.serialization.property("contact_id", core.serialization.string().optional()),
    email: core.serialization.string().optional(),
    emailId: core.serialization.property("email_id", core.serialization.string().optional()),
    fullName: core.serialization.property("full_name", core.serialization.string().optional()),
    phone: core.serialization.string().optional(),
    status: ListSurveyQuestionAnswersReportingResponseAnswersItemContactStatus.optional(),
});

export declare namespace ListSurveyQuestionAnswersReportingResponseAnswersItemContact {
    export interface Raw {
        avatar_url?: string | null;
        consents_to_one_to_one_messaging?: boolean | null;
        contact_id?: string | null;
        email?: string | null;
        email_id?: string | null;
        full_name?: string | null;
        phone?: string | null;
        status?: ListSurveyQuestionAnswersReportingResponseAnswersItemContactStatus.Raw | null;
    }
}
