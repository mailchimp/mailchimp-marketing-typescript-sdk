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
 * A summary of a subscriber removed from an Automation workflow.
 */
export interface SubscriberRemovedFromAutomationWorkflow {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.SubscriberRemovedFromAutomationWorkflowLinksItemItem[][];
    /** The list member's email address. */
    emailAddress?: string;
    /** The MD5 hash of the lowercase version of the list member's email address. */
    id?: string;
    /** A string that uniquely identifies a list. */
    listId?: string;
    /** A string that uniquely identifies an Automation workflow. */
    workflowId?: string;
}
