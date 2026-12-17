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
 * Information about an Ecommerce Store's specific Promo Code
 */
export interface ECommercePromoCode {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ECommercePromoCodeLinksItem[];
    /** The discount code. Restricted to UTF-8 characters with max length 50. */
    code?: string;
    /** The date and time the promotion was created in ISO 8601 format. */
    createdAtForeign?: Date;
    /** Whether the promo code is currently enabled. */
    enabled?: boolean;
    /** A unique identifier for the promo Code. */
    id?: string;
    /** The url that should be used in the promotion campaign restricted to UTF-8 characters with max length 2000. */
    redemptionUrl?: string;
    /** The date and time the promotion was updated in ISO 8601 format. */
    updatedAtForeign?: Date;
    /** Number of times promo code has been used. */
    usageCount?: number;
}
