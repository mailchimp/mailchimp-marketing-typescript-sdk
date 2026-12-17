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
 * The delay settings for an Automation email.
 */
export interface AutomationWorkflowEmailDelay {
    /** The action that triggers the delay of an Automation email. */
    action?: Mailchimp.AutomationWorkflowEmailDelayAction;
    /** The user-friendly description of the action that triggers an Automation email. */
    actionDescription?: string;
    /** The delay amount for an Automation email. */
    amount?: number;
    /** Whether the delay settings describe before or after the delay action of an Automation email. */
    direction?: Mailchimp.AutomationWorkflowEmailDelayDirection;
    /** The user-friendly description of the delay and trigger action settings for an Automation email. */
    fullDescription?: string;
    /** The type of delay for an Automation email. */
    type?: Mailchimp.AutomationWorkflowEmailDelayType;
}
