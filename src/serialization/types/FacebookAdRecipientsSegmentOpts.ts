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
import { FacebookAdRecipientsSegmentOptsMatch } from "./FacebookAdRecipientsSegmentOptsMatch.js";
import { FacebookAdRecipientsSegmentOptsSavedSegmentId } from "./FacebookAdRecipientsSegmentOptsSavedSegmentId.js";
import { SegmentType } from "./SegmentType.js";

export const FacebookAdRecipientsSegmentOpts: core.serialization.ObjectSchema<
    serializers.FacebookAdRecipientsSegmentOpts.Raw,
    Mailchimp.FacebookAdRecipientsSegmentOpts
> = core.serialization.object({
    conditions: SegmentType.optional(),
    match: FacebookAdRecipientsSegmentOptsMatch.optional(),
    prebuiltSegmentId: core.serialization.property("prebuilt_segment_id", core.serialization.string().optional()),
    savedSegmentId: core.serialization.property(
        "saved_segment_id",
        FacebookAdRecipientsSegmentOptsSavedSegmentId.optional(),
    ),
});

export declare namespace FacebookAdRecipientsSegmentOpts {
    export interface Raw {
        conditions?: SegmentType.Raw | null;
        match?: FacebookAdRecipientsSegmentOptsMatch.Raw | null;
        prebuilt_segment_id?: string | null;
        saved_segment_id?: FacebookAdRecipientsSegmentOptsSavedSegmentId.Raw | null;
    }
}
