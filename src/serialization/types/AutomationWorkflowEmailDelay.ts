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

import type * as Mailchimp from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { AutomationWorkflowEmailDelayAction } from "./AutomationWorkflowEmailDelayAction.js";
import { AutomationWorkflowEmailDelayDirection } from "./AutomationWorkflowEmailDelayDirection.js";
import { AutomationWorkflowEmailDelayType } from "./AutomationWorkflowEmailDelayType.js";

export const AutomationWorkflowEmailDelay: core.serialization.ObjectSchema<
    serializers.AutomationWorkflowEmailDelay.Raw,
    Mailchimp.AutomationWorkflowEmailDelay
> = core.serialization.object({
    action: AutomationWorkflowEmailDelayAction.optional(),
    actionDescription: core.serialization.property("action_description", core.serialization.string().optional()),
    amount: core.serialization.number().optional(),
    direction: AutomationWorkflowEmailDelayDirection.optional(),
    fullDescription: core.serialization.property("full_description", core.serialization.string().optional()),
    type: AutomationWorkflowEmailDelayType.optional(),
});

export declare namespace AutomationWorkflowEmailDelay {
    export interface Raw {
        action?: AutomationWorkflowEmailDelayAction.Raw | null;
        action_description?: string | null;
        amount?: number | null;
        direction?: AutomationWorkflowEmailDelayDirection.Raw | null;
        full_description?: string | null;
        type?: AutomationWorkflowEmailDelayType.Raw | null;
    }
}
