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

export const UpdateCampaignsRequestRssOptsScheduleDailySend: core.serialization.ObjectSchema<
    serializers.UpdateCampaignsRequestRssOptsScheduleDailySend.Raw,
    Mailchimp.UpdateCampaignsRequestRssOptsScheduleDailySend
> = core.serialization.object({
    friday: core.serialization.boolean().optional(),
    monday: core.serialization.boolean().optional(),
    saturday: core.serialization.boolean().optional(),
    sunday: core.serialization.boolean().optional(),
    thursday: core.serialization.boolean().optional(),
    tuesday: core.serialization.boolean().optional(),
    wednesday: core.serialization.boolean().optional(),
});

export declare namespace UpdateCampaignsRequestRssOptsScheduleDailySend {
    export interface Raw {
        friday?: boolean | null;
        monday?: boolean | null;
        saturday?: boolean | null;
        sunday?: boolean | null;
        thursday?: boolean | null;
        tuesday?: boolean | null;
        wednesday?: boolean | null;
    }
}
