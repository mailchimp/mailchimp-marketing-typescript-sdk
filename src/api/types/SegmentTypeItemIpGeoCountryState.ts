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
 * Segment by a specific country or US state.
 */
export interface SegmentTypeItemIpGeoCountryState {
    /** Segmenting subscribers who are within a specific location. */
    field: Mailchimp.SegmentTypeItemIpGeoCountryStateField;
    /** Segment members who are within a specific country or US state. */
    op: Mailchimp.SegmentTypeItemIpGeoCountryStateOp;
    /** The two-letter country code or US state abbreviation. */
    value: string;
}
