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
import { CreateStoreCartEcommerceRequestLinesItemPrice } from "./CreateStoreCartEcommerceRequestLinesItemPrice.js";

export const CreateStoreCartEcommerceRequestLinesItem: core.serialization.ObjectSchema<
    serializers.CreateStoreCartEcommerceRequestLinesItem.Raw,
    Mailchimp.CreateStoreCartEcommerceRequestLinesItem
> = core.serialization.object({
    id: core.serialization.string(),
    price: CreateStoreCartEcommerceRequestLinesItemPrice,
    productId: core.serialization.property("product_id", core.serialization.string()),
    productVariantId: core.serialization.property("product_variant_id", core.serialization.string()),
    quantity: core.serialization.number(),
});

export declare namespace CreateStoreCartEcommerceRequestLinesItem {
    export interface Raw {
        id: string;
        price: CreateStoreCartEcommerceRequestLinesItemPrice.Raw;
        product_id: string;
        product_variant_id: string;
        quantity: number;
    }
}
