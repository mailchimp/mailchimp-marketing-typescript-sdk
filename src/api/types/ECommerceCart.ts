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

import type * as Mailchimp from "../index.js";

/**
 * Information about a specific cart.
 */
export interface ECommerceCart {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ECommerceCartLinksItem[];
    /** A string that uniquely identifies the campaign associated with a cart. */
    campaignId?: string;
    /** The URL for the cart. This parameter is required for [Abandoned Cart](https://mailchimp.com/help/create-a-classic-abandoned-cart-email/) automations. */
    checkoutUrl?: string;
    /** The date and time the cart was created in ISO 8601 format. */
    createdAt?: Date;
    /** The three-letter ISO 4217 code for the currency that the cart uses. */
    currencyCode?: string;
    customer?: Mailchimp.ECommerceCustomer;
    /** A unique identifier for the cart. */
    id?: string;
    /** An array of the cart's line items. */
    lines?: Mailchimp.ECommerceCartLineItem[];
    /** The order total for the cart. */
    orderTotal?: number;
    /** The total tax for the cart. */
    taxTotal?: number;
    /** The date and time the cart was last updated in ISO 8601 format. */
    updatedAt?: Date;
}
