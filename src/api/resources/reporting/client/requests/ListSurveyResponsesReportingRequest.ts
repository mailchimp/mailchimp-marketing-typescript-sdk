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
 *         surveyId: "survey_id"
 *     }
 */
export interface ListSurveyResponsesReportingRequest {
    /** The ID of the survey. */
    surveyId: string;
    /** A comma-separated list of fields to return. Reference parameters of sub-objects with dot notation. */
    fields?: string | string[];
    /** A comma-separated list of fields to exclude. Reference parameters of sub-objects with dot notation. */
    excludeFields?: string | string[];
    /** The ID of the question that was answered. */
    answeredQuestion?: number;
    /** The ID of the option chosen to filter responses on. */
    choseAnswer?: string;
    /** Filter survey responses by familiarity of the respondents. */
    respondentFamiliarityIs?: Mailchimp.ListSurveyResponsesReportingRequestRespondentFamiliarityIs;
}
