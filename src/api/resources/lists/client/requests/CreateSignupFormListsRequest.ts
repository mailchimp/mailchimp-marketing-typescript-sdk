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
 *         listId: "list_id"
 *     }
 */
export interface CreateSignupFormListsRequest {
    /** The unique ID for the list. */
    listId: string;
    /** The signup form body content. */
    contents?: Mailchimp.CreateSignupFormListsRequestContentsItem[];
    /** Options for customizing your signup form header. */
    header?: Mailchimp.CreateSignupFormListsRequestHeader;
    /** An array of objects, each representing an element style for the signup form. */
    styles?: Mailchimp.CreateSignupFormListsRequestStylesItem[];
}
