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
 * Segment by amount spent on a single order or across all orders.
 */
export interface SegmentTypeItemEcommSpent {
    /** Segment by amount spent on a single order or across all orders. */
    field?: Mailchimp.SegmentTypeItemEcommSpentField;
    /** Members who have spent 'more' or 'less' than then specified value. */
    op?: Mailchimp.SegmentTypeItemEcommSpentOp;
    value?: Mailchimp.SegmentTypeItemEcommSpentValue;
}
