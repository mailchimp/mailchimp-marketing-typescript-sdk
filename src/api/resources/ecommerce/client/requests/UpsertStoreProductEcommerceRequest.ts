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
 *         productId: "product_id",
 *         id: "id"
 *     }
 */
export interface UpsertStoreProductEcommerceRequest {
    /** The store id. */
    storeId: string;
    /** The id for the product of a store. */
    productId: string;
    /** The description of a product. */
    description?: string;
    /** The handle of a product. */
    handle?: string;
    /** A unique identifier for the product. */
    id: Mailchimp.UpsertStoreProductEcommerceRequestId;
    /** The image URL for a product. */
    imageUrl?: string;
    /** An array of the product's images. */
    images?: Mailchimp.UpsertStoreProductEcommerceRequestImagesItem[];
    /** The date and time the product was published. */
    publishedAtForeign?: string;
    /** The title of a product. */
    title?: string;
    /** The type of product. */
    type?: string;
    /** The URL for a product. */
    url?: string;
    /** An array of the product's variants. At least one variant is required for each product. A variant can use the same `id` and `title` as the parent product. */
    variants?: Mailchimp.UpsertStoreProductEcommerceRequestVariantsItem[];
    /** The vendor for a product. */
    vendor?: string;
}
