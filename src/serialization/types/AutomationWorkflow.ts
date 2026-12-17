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
import { AutomationWorkflowLinksItem } from "./AutomationWorkflowLinksItem.js";
import { AutomationWorkflowRecipients } from "./AutomationWorkflowRecipients.js";
import { AutomationWorkflowReportSummary } from "./AutomationWorkflowReportSummary.js";
import { AutomationWorkflowSettings } from "./AutomationWorkflowSettings.js";
import { AutomationWorkflowStatus } from "./AutomationWorkflowStatus.js";
import { AutomationWorkflowTracking } from "./AutomationWorkflowTracking.js";
import { AutomationWorkflowTriggerSettings } from "./AutomationWorkflowTriggerSettings.js";

export const AutomationWorkflow: core.serialization.ObjectSchema<
    serializers.AutomationWorkflow.Raw,
    Mailchimp.AutomationWorkflow
> = core.serialization.object({
    links: core.serialization.property("_links", core.serialization.list(AutomationWorkflowLinksItem).optional()),
    createTime: core.serialization.property("create_time", core.serialization.date().optional()),
    emailsSent: core.serialization.property("emails_sent", core.serialization.number().optional()),
    id: core.serialization.string().optional(),
    recipients: AutomationWorkflowRecipients.optional(),
    reportSummary: core.serialization.property("report_summary", AutomationWorkflowReportSummary.optional()),
    settings: AutomationWorkflowSettings.optional(),
    startTime: core.serialization.property("start_time", core.serialization.date().optional()),
    status: AutomationWorkflowStatus.optional(),
    tracking: AutomationWorkflowTracking.optional(),
    triggerSettings: core.serialization.property("trigger_settings", AutomationWorkflowTriggerSettings.optional()),
});

export declare namespace AutomationWorkflow {
    export interface Raw {
        _links?: AutomationWorkflowLinksItem.Raw[] | null;
        create_time?: string | null;
        emails_sent?: number | null;
        id?: string | null;
        recipients?: AutomationWorkflowRecipients.Raw | null;
        report_summary?: AutomationWorkflowReportSummary.Raw | null;
        settings?: AutomationWorkflowSettings.Raw | null;
        start_time?: string | null;
        status?: AutomationWorkflowStatus.Raw | null;
        tracking?: AutomationWorkflowTracking.Raw | null;
        trigger_settings?: AutomationWorkflowTriggerSettings.Raw | null;
    }
}
