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
 * A list of segments. Each segment contains only its metadata.
 */
export interface GetSegmentListResponse {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.GetSegmentListResponseLinksItem[];
    /** A cursor pointing to the last item on this page of the collection. Paginate through a collection of records by setting the `cursor` parameter on a subsequent request to this value. */
    nextCursor?: string;
    /** The segments of the list. The `read_only` property of each segment shows if you can update it. */
    segments?: Mailchimp.GetSegmentListResponseSegmentsItem[];
    /** The total number of segments that match the request. It does not change with `count` or `cursor`. */
    totalItems?: number;
}
