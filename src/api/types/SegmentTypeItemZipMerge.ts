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
 * Segment by an address-type merge field within a given distance.
 */
export interface SegmentTypeItemZipMerge {
    /** The city or the zip being used to segment against. */
    extra: string;
    /** An address or zip-type merge field to segment. */
    field: string;
    /** Whether the member's address merge field is within a given distance from a city or zip. */
    op: Mailchimp.SegmentTypeItemZipMergeOp;
    /** The distance from the city/zip. */
    value: string;
}
