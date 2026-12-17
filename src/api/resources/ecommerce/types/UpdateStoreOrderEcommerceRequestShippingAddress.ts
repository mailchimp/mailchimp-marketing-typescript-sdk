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

import type * as Mailchimp from "../../../index.js";

/**
 * The shipping address for the order.
 */
export interface UpdateStoreOrderEcommerceRequestShippingAddress {
    /** The shipping address for the order. */
    address1?: string;
    /** An additional field for the shipping address. */
    address2?: string;
    /** The city in the order's shipping address. */
    city?: string;
    /** The company associated with an order's shipping address. */
    company?: string;
    /** The country in the order's shipping address. */
    country?: string;
    /** The two-letter code for the country in the shipping address. */
    countryCode?: string;
    /** The latitude for the shipping address location. */
    latitude?: Mailchimp.UpdateStoreOrderEcommerceRequestShippingAddressLatitude;
    /** The longitude for the shipping address location. */
    longitude?: Mailchimp.UpdateStoreOrderEcommerceRequestShippingAddressLongitude;
    /** The name associated with an order's shipping address. */
    name?: string;
    /** The phone number for the order's shipping address */
    phone?: string;
    /** The postal or zip code in the order's shipping address. */
    postalCode?: string;
    /** The state or normalized province in the order's shipping address. */
    province?: string;
    /** The two-letter code for the province or state the order's shipping address is located in. */
    provinceCode?: string;
}
