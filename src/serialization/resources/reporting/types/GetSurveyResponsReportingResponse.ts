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
import { GetSurveyResponsReportingResponseContact } from "./GetSurveyResponsReportingResponseContact.js";
import { GetSurveyResponsReportingResponseResultsItem } from "./GetSurveyResponsReportingResponseResultsItem.js";

export const GetSurveyResponsReportingResponse: core.serialization.ObjectSchema<
    serializers.GetSurveyResponsReportingResponse.Raw,
    Mailchimp.GetSurveyResponsReportingResponse
> = core.serialization.object({
    contact: GetSurveyResponsReportingResponseContact.optional(),
    isNewContact: core.serialization.property("is_new_contact", core.serialization.boolean().optional()),
    responseId: core.serialization.property("response_id", core.serialization.string().optional()),
    results: core.serialization.list(GetSurveyResponsReportingResponseResultsItem).optional(),
    submittedAt: core.serialization.property("submitted_at", core.serialization.date().optional()),
});

export declare namespace GetSurveyResponsReportingResponse {
    export interface Raw {
        contact?: GetSurveyResponsReportingResponseContact.Raw | null;
        is_new_contact?: boolean | null;
        response_id?: string | null;
        results?: GetSurveyResponsReportingResponseResultsItem.Raw[] | null;
        submitted_at?: string | null;
    }
}
