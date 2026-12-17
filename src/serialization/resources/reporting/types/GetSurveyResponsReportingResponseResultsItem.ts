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
import { GetSurveyResponsReportingResponseResultsItemQuestionType } from "./GetSurveyResponsReportingResponseResultsItemQuestionType.js";

export const GetSurveyResponsReportingResponseResultsItem: core.serialization.ObjectSchema<
    serializers.GetSurveyResponsReportingResponseResultsItem.Raw,
    Mailchimp.GetSurveyResponsReportingResponseResultsItem
> = core.serialization.object({
    answer: core.serialization.string().optional(),
    query: core.serialization.string().optional(),
    questionId: core.serialization.property("question_id", core.serialization.string().optional()),
    questionType: core.serialization.property(
        "question_type",
        GetSurveyResponsReportingResponseResultsItemQuestionType.optional(),
    ),
});

export declare namespace GetSurveyResponsReportingResponseResultsItem {
    export interface Raw {
        answer?: string | null;
        query?: string | null;
        question_id?: string | null;
        question_type?: GetSurveyResponsReportingResponseResultsItemQuestionType.Raw | null;
    }
}
