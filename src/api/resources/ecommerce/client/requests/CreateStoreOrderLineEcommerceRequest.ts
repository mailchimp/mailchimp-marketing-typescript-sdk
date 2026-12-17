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

import type * as Mailchimp from "../../../../index.js";

/**
 * @example
 *     {
 *         storeId: "store_id",
 *         orderId: "order_id",
 *         id: "id",
 *         price: 1.1,
 *         productId: "product_id",
 *         productVariantId: "product_variant_id",
 *         quantity: 1
 *     }
 */
export interface CreateStoreOrderLineEcommerceRequest {
    /** The store id. */
    storeId: string;
    /** The id for the order in a store. */
    orderId: string;
    discount?: Mailchimp.CreateStoreOrderLineEcommerceRequestDiscount;
    /** A unique identifier for the order line item. */
    id: string;
    price: Mailchimp.CreateStoreOrderLineEcommerceRequestPrice;
    product?: Mailchimp.EcommerceStoresOrdersPost;
    /** A unique identifier for the product associated with the order line item. */
    productId: string;
    /** A unique identifier for the product variant associated with the order line item. */
    productVariantId: string;
    /** The quantity of an order line item. */
    quantity: number;
}
