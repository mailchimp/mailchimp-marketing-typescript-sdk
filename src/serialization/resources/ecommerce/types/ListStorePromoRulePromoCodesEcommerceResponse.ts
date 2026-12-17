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

import type * as Mailchimp from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { ECommercePromoCode } from "../../../types/ECommercePromoCode.js";
import { ListStorePromoRulePromoCodesEcommerceResponseLinksItem } from "./ListStorePromoRulePromoCodesEcommerceResponseLinksItem.js";

export const ListStorePromoRulePromoCodesEcommerceResponse: core.serialization.ObjectSchema<
    serializers.ListStorePromoRulePromoCodesEcommerceResponse.Raw,
    Mailchimp.ListStorePromoRulePromoCodesEcommerceResponse
> = core.serialization.object({
    links: core.serialization.property(
        "_links",
        core.serialization.list(ListStorePromoRulePromoCodesEcommerceResponseLinksItem).optional(),
    ),
    promoCodes: core.serialization.property("promo_codes", core.serialization.list(ECommercePromoCode).optional()),
    storeId: core.serialization.property("store_id", core.serialization.string().optional()),
    totalItems: core.serialization.property("total_items", core.serialization.number().optional()),
});

export declare namespace ListStorePromoRulePromoCodesEcommerceResponse {
    export interface Raw {
        _links?: ListStorePromoRulePromoCodesEcommerceResponseLinksItem.Raw[] | null;
        promo_codes?: ECommercePromoCode.Raw[] | null;
        store_id?: string | null;
        total_items?: number | null;
    }
}
