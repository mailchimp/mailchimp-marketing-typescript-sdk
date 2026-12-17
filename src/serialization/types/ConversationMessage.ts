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
import { ConversationMessageLinksItem } from "./ConversationMessageLinksItem.js";

export const ConversationMessage: core.serialization.ObjectSchema<
    serializers.ConversationMessage.Raw,
    Mailchimp.ConversationMessage
> = core.serialization.object({
    links: core.serialization.property("_links", core.serialization.list(ConversationMessageLinksItem).optional()),
    conversationId: core.serialization.property("conversation_id", core.serialization.string().optional()),
    fromEmail: core.serialization.property("from_email", core.serialization.string().optional()),
    fromLabel: core.serialization.property("from_label", core.serialization.string().optional()),
    id: core.serialization.string().optional(),
    listId: core.serialization.property("list_id", core.serialization.number().optional()),
    message: core.serialization.string().optional(),
    read: core.serialization.boolean().optional(),
    subject: core.serialization.string().optional(),
    timestamp: core.serialization.date().optional(),
});

export declare namespace ConversationMessage {
    export interface Raw {
        _links?: ConversationMessageLinksItem.Raw[] | null;
        conversation_id?: string | null;
        from_email?: string | null;
        from_label?: string | null;
        id?: string | null;
        list_id?: number | null;
        message?: string | null;
        read?: boolean | null;
        subject?: string | null;
        timestamp?: string | null;
    }
}
