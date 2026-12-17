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
import { SegmentDefinitionContacts } from "./SegmentDefinitionContacts.js";
import { SegmentDefinitionLocation } from "./SegmentDefinitionLocation.js";
import { SegmentDefinitionMatch } from "./SegmentDefinitionMatch.js";
import { SegmentDefinitionValueOp } from "./SegmentDefinitionValueOp.js";

export const SegmentDefinition: core.serialization.ObjectSchema<
    serializers.SegmentDefinition.Raw,
    Mailchimp.SegmentDefinition
> = core.serialization.object({
    conditions: core.serialization.list(
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    contacts: SegmentDefinitionContacts.optional(),
    extra: core.serialization.unknown().optional(),
    field: core.serialization.string().optional(),
    filters: core.serialization
        .list(core.serialization.record(core.serialization.string(), core.serialization.unknown()))
        .optional(),
    location: SegmentDefinitionLocation.optional(),
    match: SegmentDefinitionMatch,
    op: core.serialization.string().optional(),
    schemaVersion: core.serialization.property("schema_version", core.serialization.number().optional()),
    value: core.serialization.unknown().optional(),
    valueOp: core.serialization.property("value_op", SegmentDefinitionValueOp.optional()),
});

export declare namespace SegmentDefinition {
    export interface Raw {
        conditions: Record<string, unknown>[];
        contacts?: SegmentDefinitionContacts.Raw | null;
        extra?: unknown | null;
        field?: string | null;
        filters?: Record<string, unknown>[] | null;
        location?: SegmentDefinitionLocation.Raw | null;
        match: SegmentDefinitionMatch.Raw;
        op?: string | null;
        schema_version?: number | null;
        value?: unknown | null;
        value_op?: SegmentDefinitionValueOp.Raw | null;
    }
}
