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
import { SegmentTypeItemNewSubscribersField } from "./SegmentTypeItemNewSubscribersField.js";
import { SegmentTypeItemNewSubscribersOp } from "./SegmentTypeItemNewSubscribersOp.js";

export const SegmentTypeItemNewSubscribers: core.serialization.ObjectSchema<
    serializers.SegmentTypeItemNewSubscribers.Raw,
    Mailchimp.SegmentTypeItemNewSubscribers
> = core.serialization.object({
    field: SegmentTypeItemNewSubscribersField.optional(),
    op: SegmentTypeItemNewSubscribersOp.optional(),
    value: core.serialization.string().optional(),
});

export declare namespace SegmentTypeItemNewSubscribers {
    export interface Raw {
        field?: SegmentTypeItemNewSubscribersField.Raw | null;
        op?: SegmentTypeItemNewSubscribersOp.Raw | null;
        value?: string | null;
    }
}
