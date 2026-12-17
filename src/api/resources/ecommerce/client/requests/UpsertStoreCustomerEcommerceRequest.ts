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
 *         customerId: "customer_id"
 *     }
 */
export interface UpsertStoreCustomerEcommerceRequest {
    /** The store id. */
    storeId: string;
    /** The id for the customer of a store. */
    customerId: string;
    /** The customer's address. */
    address?: Mailchimp.UpsertStoreCustomerEcommerceRequestAddress;
    /** The customer's company. */
    company?: string;
    /** The customer's email address. */
    emailAddress?: string;
    /** The customer's first name. */
    firstName?: string;
    /** A unique identifier for the customer. Limited to 50 characters. */
    id?: string;
    /** The customer's last name. */
    lastName?: string;
    /** The customer's opt-in status. This value will never overwrite the opt-in status of a pre-existing Mailchimp list member, but will apply to list members that are added through the e-commerce API endpoints. Customers who don't opt in to your Mailchimp list [will be added as `Transactional` members](https://mailchimp.com/developer/marketing/docs/e-commerce/#customers). */
    optInStatus?: boolean;
    /** A US phone number for SMS contact. */
    smsPhoneNumber?: string;
    totalSpent?: Mailchimp.UpsertStoreCustomerEcommerceRequestTotalSpent;
}
