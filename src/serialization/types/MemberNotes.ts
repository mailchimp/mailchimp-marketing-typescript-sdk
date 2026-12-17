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
import { MemberNotesLinksItem } from "./MemberNotesLinksItem.js";

export const MemberNotes: core.serialization.ObjectSchema<serializers.MemberNotes.Raw, Mailchimp.MemberNotes> =
    core.serialization.object({
        links: core.serialization.property("_links", core.serialization.list(MemberNotesLinksItem).optional()),
        contactId: core.serialization.property("contact_id", core.serialization.string().optional()),
        createdAt: core.serialization.property("created_at", core.serialization.date().optional()),
        createdBy: core.serialization.property("created_by", core.serialization.string().optional()),
        emailId: core.serialization.property("email_id", core.serialization.string().optional()),
        id: core.serialization.number().optional(),
        listId: core.serialization.property("list_id", core.serialization.string().optional()),
        note: core.serialization.string().optional(),
        updatedAt: core.serialization.property("updated_at", core.serialization.date().optional()),
    });

export declare namespace MemberNotes {
    export interface Raw {
        _links?: MemberNotesLinksItem.Raw[] | null;
        contact_id?: string | null;
        created_at?: string | null;
        created_by?: string | null;
        email_id?: string | null;
        id?: number | null;
        list_id?: string | null;
        note?: string | null;
        updated_at?: string | null;
    }
}
