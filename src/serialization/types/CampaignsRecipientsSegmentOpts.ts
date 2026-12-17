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
import { CampaignsRecipientsSegmentOptsMatch } from "./CampaignsRecipientsSegmentOptsMatch.js";
import { CampaignsRecipientsSegmentOptsSavedSegmentId } from "./CampaignsRecipientsSegmentOptsSavedSegmentId.js";
import { SegmentType } from "./SegmentType.js";

export const CampaignsRecipientsSegmentOpts: core.serialization.ObjectSchema<
    serializers.CampaignsRecipientsSegmentOpts.Raw,
    Mailchimp.CampaignsRecipientsSegmentOpts
> = core.serialization.object({
    conditions: SegmentType.optional(),
    match: CampaignsRecipientsSegmentOptsMatch.optional(),
    prebuiltSegmentId: core.serialization.property("prebuilt_segment_id", core.serialization.string().optional()),
    savedSegmentId: core.serialization.property(
        "saved_segment_id",
        CampaignsRecipientsSegmentOptsSavedSegmentId.optional(),
    ),
});

export declare namespace CampaignsRecipientsSegmentOpts {
    export interface Raw {
        conditions?: SegmentType.Raw | null;
        match?: CampaignsRecipientsSegmentOptsMatch.Raw | null;
        prebuilt_segment_id?: string | null;
        saved_segment_id?: CampaignsRecipientsSegmentOptsSavedSegmentId.Raw | null;
    }
}
