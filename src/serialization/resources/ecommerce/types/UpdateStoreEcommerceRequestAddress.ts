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
import { UpdateStoreEcommerceRequestAddressLatitude } from "./UpdateStoreEcommerceRequestAddressLatitude.js";
import { UpdateStoreEcommerceRequestAddressLongitude } from "./UpdateStoreEcommerceRequestAddressLongitude.js";

export const UpdateStoreEcommerceRequestAddress: core.serialization.ObjectSchema<
    serializers.UpdateStoreEcommerceRequestAddress.Raw,
    Mailchimp.UpdateStoreEcommerceRequestAddress
> = core.serialization.object({
    address1: core.serialization.string().optional(),
    address2: core.serialization.string().optional(),
    city: core.serialization.string().optional(),
    country: core.serialization.string().optional(),
    countryCode: core.serialization.property("country_code", core.serialization.string().optional()),
    latitude: UpdateStoreEcommerceRequestAddressLatitude.optional(),
    longitude: UpdateStoreEcommerceRequestAddressLongitude.optional(),
    postalCode: core.serialization.property("postal_code", core.serialization.string().optional()),
    province: core.serialization.string().optional(),
    provinceCode: core.serialization.property("province_code", core.serialization.string().optional()),
});

export declare namespace UpdateStoreEcommerceRequestAddress {
    export interface Raw {
        address1?: string | null;
        address2?: string | null;
        city?: string | null;
        country?: string | null;
        country_code?: string | null;
        latitude?: UpdateStoreEcommerceRequestAddressLatitude.Raw | null;
        longitude?: UpdateStoreEcommerceRequestAddressLongitude.Raw | null;
        postal_code?: string | null;
        province?: string | null;
        province_code?: string | null;
    }
}
