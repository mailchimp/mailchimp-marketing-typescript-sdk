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
 * The details of a survey question's report.
 */
export interface SurveyQuestionReport {
    /** The average rating for this range question. */
    averageRating?: number;
    /** For email question types, how many are new, known, or unknown contacts. */
    contactCounts?: Mailchimp.SurveyQuestionReportContactCounts;
    /** Whether this survey question has an 'other' option. */
    hasOther?: boolean;
    /** The ID of the survey question. */
    id?: string;
    /** Whether this survey question is required to answer. */
    isRequired?: boolean;
    /** A [merge field](https://mailchimp.com/developer/marketing/docs/merge-fields/) for an audience. */
    mergeField?: Mailchimp.SurveyQuestionReportMergeField;
    /** The answer choices for this question. */
    options?: Mailchimp.SurveyQuestionReportOptionsItem[];
    /** Label used for the 'other' option of this survey question. */
    otherLabel?: string;
    /** Placeholder text for this survey question's answer box. */
    placeholderLabel?: string;
    /** The query of the survey question. */
    query?: string;
    /** Label for the high end of the range. */
    rangeHighLabel?: string;
    /** Label for the low end of the range. */
    rangeLowLabel?: string;
    /** Whether the subscribe checkbox is shown for this email question. */
    subscribeCheckboxEnabled?: boolean;
    /** Label used for the subscribe checkbox for this email question. */
    subscribeCheckboxLabel?: string;
    /** The unique ID of the survey. */
    surveyId?: string;
    /** The total number of responses to this question. */
    totalResponses?: number;
    /** The response type of the survey question. */
    type?: Mailchimp.SurveyQuestionReportType;
}
