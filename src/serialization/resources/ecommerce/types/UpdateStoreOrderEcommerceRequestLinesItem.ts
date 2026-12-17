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
import { UpdateStoreOrderEcommerceRequestLinesItemDiscount } from "./UpdateStoreOrderEcommerceRequestLinesItemDiscount.js";
import { UpdateStoreOrderEcommerceRequestLinesItemPrice } from "./UpdateStoreOrderEcommerceRequestLinesItemPrice.js";

export const UpdateStoreOrderEcommerceRequestLinesItem: core.serialization.ObjectSchema<
    serializers.UpdateStoreOrderEcommerceRequestLinesItem.Raw,
    Mailchimp.UpdateStoreOrderEcommerceRequestLinesItem
> = core.serialization.object({
    discount: UpdateStoreOrderEcommerceRequestLinesItemDiscount.optional(),
    id: core.serialization.string().optional(),
    price: UpdateStoreOrderEcommerceRequestLinesItemPrice.optional(),
    productId: core.serialization.property("product_id", core.serialization.string().optional()),
    productVariantId: core.serialization.property("product_variant_id", core.serialization.string().optional()),
    quantity: core.serialization.number().optional(),
});

export declare namespace UpdateStoreOrderEcommerceRequestLinesItem {
    export interface Raw {
        discount?: UpdateStoreOrderEcommerceRequestLinesItemDiscount.Raw | null;
        id?: string | null;
        price?: UpdateStoreOrderEcommerceRequestLinesItemPrice.Raw | null;
        product_id?: string | null;
        product_variant_id?: string | null;
        quantity?: number | null;
    }
}
