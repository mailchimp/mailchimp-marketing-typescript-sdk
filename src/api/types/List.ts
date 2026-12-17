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
 * Information about a specific segment.
 */
export interface List {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListLinksItem[];
    /** The date and time the segment was created in ISO 8601 format. */
    createdAt?: Date;
    /** The unique id for the segment. */
    id?: number;
    /** The list id. */
    listId?: string;
    /** The number of active subscribers currently included in the segment. */
    memberCount?: number;
    /** The name of the segment. */
    name?: string;
    /** The conditions of the segment. Static segments (tags) and fuzzy segments don't have conditions. */
    options?: Mailchimp.ListOptions;
    /** The type of segment. Static segments are now known as tags. Learn more about [tags](https://mailchimp.com/help/getting-started-tags?utm_source=mc-api&utm_medium=docs&utm_campaign=apidocs). */
    type?: Mailchimp.ListType;
    /** The date and time the segment was last updated in ISO 8601 format. */
    updatedAt?: Date;
}
