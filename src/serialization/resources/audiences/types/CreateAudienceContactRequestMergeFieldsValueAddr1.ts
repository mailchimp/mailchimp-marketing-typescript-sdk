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

export const CreateAudienceContactRequestMergeFieldsValueAddr1: core.serialization.ObjectSchema<
    serializers.CreateAudienceContactRequestMergeFieldsValueAddr1.Raw,
    Mailchimp.CreateAudienceContactRequestMergeFieldsValueAddr1
> = core.serialization.object({
    addr1: core.serialization.string(),
    addr2: core.serialization.string().optional(),
    city: core.serialization.string(),
    state: core.serialization.string(),
    zip: core.serialization.string(),
    country: core.serialization.string().optional(),
});

export declare namespace CreateAudienceContactRequestMergeFieldsValueAddr1 {
    export interface Raw {
        addr1: string;
        addr2?: string | null;
        city: string;
        state: string;
        zip: string;
        country?: string | null;
    }
}
