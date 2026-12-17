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

import type * as Mailchimp from "../../../../index.js";

/**
 * @example
 *     {
 *         listId: "list_id",
 *         interestCategoryId: "interest_category_id"
 *     }
 */
export interface UpdateInterestCategoryListsRequest {
    /** The unique ID for the list. */
    listId: string;
    /** The unique ID for the interest category. */
    interestCategoryId: string;
    /** The order that the categories are displayed in the list. Lower numbers display first. */
    displayOrder?: number;
    /** The text description of this category. This field appears on signup forms and is often phrased as a question. */
    title?: string;
    /** Determines how this category’s interests appear on signup forms. */
    type?: Mailchimp.UpdateInterestCategoryListsRequestType;
}
