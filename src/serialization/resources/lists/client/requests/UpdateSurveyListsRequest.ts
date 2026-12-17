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

import type * as Mailchimp from "../../../../../api/index.js";
import * as core from "../../../../../core/index.js";
import type * as serializers from "../../../../index.js";
import { SurveySectionRequest } from "../../../../types/SurveySectionRequest.js";

export const UpdateSurveyListsRequest: core.serialization.Schema<
    serializers.UpdateSurveyListsRequest.Raw,
    Omit<Mailchimp.UpdateSurveyListsRequest, "listId" | "surveyId">
> = core.serialization.object({
    title: core.serialization.string().optional(),
    isPipedToInbox: core.serialization.property("is_piped_to_inbox", core.serialization.boolean().optional()),
    sections: core.serialization.list(SurveySectionRequest).optional(),
});

export declare namespace UpdateSurveyListsRequest {
    export interface Raw {
        title?: string | null;
        is_piped_to_inbox?: boolean | null;
        sections?: SurveySectionRequest.Raw[] | null;
    }
}
