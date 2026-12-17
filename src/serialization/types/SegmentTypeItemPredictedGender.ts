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
import { SegmentTypeItemPredictedGenderField } from "./SegmentTypeItemPredictedGenderField.js";
import { SegmentTypeItemPredictedGenderOp } from "./SegmentTypeItemPredictedGenderOp.js";
import { SegmentTypeItemPredictedGenderValue } from "./SegmentTypeItemPredictedGenderValue.js";

export const SegmentTypeItemPredictedGender: core.serialization.ObjectSchema<
    serializers.SegmentTypeItemPredictedGender.Raw,
    Mailchimp.SegmentTypeItemPredictedGender
> = core.serialization.object({
    field: SegmentTypeItemPredictedGenderField,
    op: SegmentTypeItemPredictedGenderOp,
    value: SegmentTypeItemPredictedGenderValue,
});

export declare namespace SegmentTypeItemPredictedGender {
    export interface Raw {
        field: SegmentTypeItemPredictedGenderField.Raw;
        op: SegmentTypeItemPredictedGenderOp.Raw;
        value: SegmentTypeItemPredictedGenderValue.Raw;
    }
}
