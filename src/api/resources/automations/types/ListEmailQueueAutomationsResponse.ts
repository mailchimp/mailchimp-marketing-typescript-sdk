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
 * An automation workflow
 */
export interface ListEmailQueueAutomationsResponse {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListEmailQueueAutomationsResponseLinksItemItem[][];
    /** A string that uniquely identifies an email in an Automation workflow. */
    emailId?: string;
    /** An array of objects, each representing a subscriber queue for an email in an Automation workflow. */
    queue?: Mailchimp.ListEmailQueueAutomationsResponseQueueItem[];
    /** The total number of items matching the query regardless of pagination. */
    totalItems?: number;
    /** A string that uniquely identifies an Automation workflow. */
    workflowId?: string;
}
