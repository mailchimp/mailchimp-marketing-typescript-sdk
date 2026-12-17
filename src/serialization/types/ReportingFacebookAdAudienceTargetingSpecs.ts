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

import type * as Mailchimp from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ReportingFacebookAdAudienceTargetingSpecsInterestsItem } from "./ReportingFacebookAdAudienceTargetingSpecsInterestsItem.js";
import { ReportingFacebookAdAudienceTargetingSpecsLocations } from "./ReportingFacebookAdAudienceTargetingSpecsLocations.js";

export const ReportingFacebookAdAudienceTargetingSpecs: core.serialization.ObjectSchema<
    serializers.ReportingFacebookAdAudienceTargetingSpecs.Raw,
    Mailchimp.ReportingFacebookAdAudienceTargetingSpecs
> = core.serialization.object({
    gender: core.serialization.number().optional(),
    interests: core.serialization.list(ReportingFacebookAdAudienceTargetingSpecsInterestsItem).optional(),
    locations: ReportingFacebookAdAudienceTargetingSpecsLocations.optional(),
    maxAge: core.serialization.property("max_age", core.serialization.number().optional()),
    minAge: core.serialization.property("min_age", core.serialization.number().optional()),
});

export declare namespace ReportingFacebookAdAudienceTargetingSpecs {
    export interface Raw {
        gender?: number | null;
        interests?: ReportingFacebookAdAudienceTargetingSpecsInterestsItem.Raw[] | null;
        locations?: ReportingFacebookAdAudienceTargetingSpecsLocations.Raw | null;
        max_age?: number | null;
        min_age?: number | null;
    }
}
