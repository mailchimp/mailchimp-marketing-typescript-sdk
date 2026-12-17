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
 * The store address.
 */
export interface CreateStoreEcommerceRequestAddress {
    /** The store's mailing address. */
    address1?: string;
    /** An additional field for the store's mailing address. */
    address2?: string;
    /** The city the store is located in. */
    city?: string;
    /** The store's country. */
    country?: string;
    /** The two-letter code for to the store's country. */
    countryCode?: string;
    /** The latitude of the store location. */
    latitude?: Mailchimp.CreateStoreEcommerceRequestAddressLatitude;
    /** The longitude of the store location. */
    longitude?: Mailchimp.CreateStoreEcommerceRequestAddressLongitude;
    /** The store's postal or zip code. */
    postalCode?: string;
    /** The store's state name or normalized province. */
    province?: string;
    /** The two-letter code for the store's province or state. */
    provinceCode?: string;
}
