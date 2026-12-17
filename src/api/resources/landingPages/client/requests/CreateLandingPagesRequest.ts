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
 *     {}
 */
export interface CreateLandingPagesRequest {
    /** Will create the Landing Page using the account's Default List instead of requiring a list_id. */
    useDefaultList?: boolean;
    /** The description of this landing page. */
    description?: string;
    /** The list's ID associated with this landing page. */
    listId?: string;
    /** The name of this landing page. */
    name?: string;
    /** The ID of the store associated with this landing page. */
    storeId?: string;
    /** The template_id of this landing page. */
    templateId?: number;
    /** The title of this landing page seen in the browser's title bar. */
    title?: string;
    /** The tracking settings applied to this landing page. */
    tracking?: Mailchimp.CreateLandingPagesRequestTracking;
    /** The type of template the landing page has. */
    type?: Mailchimp.CreateLandingPagesRequestType;
}
