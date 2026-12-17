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

import type * as Mailchimp from "../../../../../api/index.js";
import * as core from "../../../../../core/index.js";
import type * as serializers from "../../../../index.js";
import { UpdateStoreOrderLineEcommerceRequestDiscount } from "../../types/UpdateStoreOrderLineEcommerceRequestDiscount.js";
import { UpdateStoreOrderLineEcommerceRequestPrice } from "../../types/UpdateStoreOrderLineEcommerceRequestPrice.js";

export const UpdateStoreOrderLineEcommerceRequest: core.serialization.Schema<
    serializers.UpdateStoreOrderLineEcommerceRequest.Raw,
    Omit<Mailchimp.UpdateStoreOrderLineEcommerceRequest, "storeId" | "orderId" | "lineId">
> = core.serialization.object({
    discount: UpdateStoreOrderLineEcommerceRequestDiscount.optional(),
    id: core.serialization.string().optional(),
    price: UpdateStoreOrderLineEcommerceRequestPrice.optional(),
    productId: core.serialization.property("product_id", core.serialization.string().optional()),
    productVariantId: core.serialization.property("product_variant_id", core.serialization.string().optional()),
    quantity: core.serialization.number().optional(),
});

export declare namespace UpdateStoreOrderLineEcommerceRequest {
    export interface Raw {
        discount?: UpdateStoreOrderLineEcommerceRequestDiscount.Raw | null;
        id?: string | null;
        price?: UpdateStoreOrderLineEcommerceRequestPrice.Raw | null;
        product_id?: string | null;
        product_variant_id?: string | null;
        quantity?: number | null;
    }
}
