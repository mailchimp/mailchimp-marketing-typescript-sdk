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

export const ReportingFacebookAdChannel: core.serialization.ObjectSchema<
    serializers.ReportingFacebookAdChannel.Raw,
    Mailchimp.ReportingFacebookAdChannel
> = core.serialization.object({
    fbPlacementAudience: core.serialization.property("fb_placement_audience", core.serialization.boolean().optional()),
    fbPlacementFeed: core.serialization.property("fb_placement_feed", core.serialization.boolean().optional()),
    igPlacementFeed: core.serialization.property("ig_placement_feed", core.serialization.boolean().optional()),
});

export declare namespace ReportingFacebookAdChannel {
    export interface Raw {
        fb_placement_audience?: boolean | null;
        fb_placement_feed?: boolean | null;
        ig_placement_feed?: boolean | null;
    }
}
