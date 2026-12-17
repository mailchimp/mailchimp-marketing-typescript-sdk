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
import { SegmentTypeItemIpGeoInField } from "./SegmentTypeItemIpGeoInField.js";
import { SegmentTypeItemIpGeoInOp } from "./SegmentTypeItemIpGeoInOp.js";

export const SegmentTypeItemIpGeoIn: core.serialization.ObjectSchema<
    serializers.SegmentTypeItemIpGeoIn.Raw,
    Mailchimp.SegmentTypeItemIpGeoIn
> = core.serialization.object({
    addr: core.serialization.string(),
    field: SegmentTypeItemIpGeoInField,
    lat: core.serialization.string(),
    lng: core.serialization.string(),
    op: SegmentTypeItemIpGeoInOp,
    value: core.serialization.number(),
});

export declare namespace SegmentTypeItemIpGeoIn {
    export interface Raw {
        addr: string;
        field: SegmentTypeItemIpGeoInField.Raw;
        lat: string;
        lng: string;
        op: SegmentTypeItemIpGeoInOp.Raw;
        value: number;
    }
}
