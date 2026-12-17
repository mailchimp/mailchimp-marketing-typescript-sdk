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

export const ConversationLastMessage: core.serialization.ObjectSchema<
    serializers.ConversationLastMessage.Raw,
    Mailchimp.ConversationLastMessage
> = core.serialization.object({
    fromEmail: core.serialization.property("from_email", core.serialization.string().optional()),
    fromLabel: core.serialization.property("from_label", core.serialization.string().optional()),
    message: core.serialization.string().optional(),
    read: core.serialization.boolean().optional(),
    subject: core.serialization.string().optional(),
    timestamp: core.serialization.date().optional(),
});

export declare namespace ConversationLastMessage {
    export interface Raw {
        from_email?: string | null;
        from_label?: string | null;
        message?: string | null;
        read?: boolean | null;
        subject?: string | null;
        timestamp?: string | null;
    }
}
