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
import { EcommerceStoresCartsPatchAddress } from "./EcommerceStoresCartsPatchAddress.js";
import { EcommerceStoresCartsPatchTotalSpent } from "./EcommerceStoresCartsPatchTotalSpent.js";

export const EcommerceStoresCartsPatch: core.serialization.ObjectSchema<
    serializers.EcommerceStoresCartsPatch.Raw,
    Mailchimp.EcommerceStoresCartsPatch
> = core.serialization.object({
    id: core.serialization.string().optional(),
    address: EcommerceStoresCartsPatchAddress.optional(),
    company: core.serialization.string().optional(),
    firstName: core.serialization.property("first_name", core.serialization.string().optional()),
    lastName: core.serialization.property("last_name", core.serialization.string().optional()),
    optInStatus: core.serialization.property("opt_in_status", core.serialization.boolean().optional()),
    totalSpent: core.serialization.property("total_spent", EcommerceStoresCartsPatchTotalSpent.optional()),
});

export declare namespace EcommerceStoresCartsPatch {
    export interface Raw {
        id?: string | null;
        address?: EcommerceStoresCartsPatchAddress.Raw | null;
        company?: string | null;
        first_name?: string | null;
        last_name?: string | null;
        opt_in_status?: boolean | null;
        total_spent?: EcommerceStoresCartsPatchTotalSpent.Raw | null;
    }
}
