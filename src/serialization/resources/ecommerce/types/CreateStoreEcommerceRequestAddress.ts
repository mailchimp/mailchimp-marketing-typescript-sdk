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
import { CreateStoreEcommerceRequestAddressLatitude } from "./CreateStoreEcommerceRequestAddressLatitude.js";
import { CreateStoreEcommerceRequestAddressLongitude } from "./CreateStoreEcommerceRequestAddressLongitude.js";

export const CreateStoreEcommerceRequestAddress: core.serialization.ObjectSchema<
    serializers.CreateStoreEcommerceRequestAddress.Raw,
    Mailchimp.CreateStoreEcommerceRequestAddress
> = core.serialization.object({
    address1: core.serialization.string().optional(),
    address2: core.serialization.string().optional(),
    city: core.serialization.string().optional(),
    country: core.serialization.string().optional(),
    countryCode: core.serialization.property("country_code", core.serialization.string().optional()),
    latitude: CreateStoreEcommerceRequestAddressLatitude.optional(),
    longitude: CreateStoreEcommerceRequestAddressLongitude.optional(),
    postalCode: core.serialization.property("postal_code", core.serialization.string().optional()),
    province: core.serialization.string().optional(),
    provinceCode: core.serialization.property("province_code", core.serialization.string().optional()),
});

export declare namespace CreateStoreEcommerceRequestAddress {
    export interface Raw {
        address1?: string | null;
        address2?: string | null;
        city?: string | null;
        country?: string | null;
        country_code?: string | null;
        latitude?: CreateStoreEcommerceRequestAddressLatitude.Raw | null;
        longitude?: CreateStoreEcommerceRequestAddressLongitude.Raw | null;
        postal_code?: string | null;
        province?: string | null;
        province_code?: string | null;
    }
}
