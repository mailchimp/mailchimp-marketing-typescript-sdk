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

import type * as Mailchimp from "../../../index.js";

/**
 * An object representing all segmentation options. This object should contain a `saved_segment_id` to use an existing segment, or you can create a new segment by including both `match` and `conditions` options.
 */
export interface UpdateCampaignsRequestRecipientsSegmentOpts {
    conditions?: Mailchimp.SegmentType;
    /** Segment match type. */
    match?: Mailchimp.UpdateCampaignsRequestRecipientsSegmentOptsMatch;
    /** The prebuilt segment id, if a prebuilt segment has been designated for this campaign. */
    prebuiltSegmentId?: string;
    /** The id for an existing saved segment. */
    savedSegmentId?: Mailchimp.UpdateCampaignsRequestRecipientsSegmentOptsSavedSegmentId;
}
