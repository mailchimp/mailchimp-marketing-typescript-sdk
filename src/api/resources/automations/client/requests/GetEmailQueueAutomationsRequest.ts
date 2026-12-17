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

/**
 * @example
 *     {
 *         workflowId: "workflow_id",
 *         workflowEmailId: "workflow_email_id",
 *         subscriberHash: "subscriber_hash"
 *     }
 */
export interface GetEmailQueueAutomationsRequest {
    /** The unique id for the Automation workflow. */
    workflowId: string;
    /** The unique id for the Automation workflow email. */
    workflowEmailId: string;
    /** The MD5 hash of the lowercase version of the list member's email address. */
    subscriberHash: string;
}
