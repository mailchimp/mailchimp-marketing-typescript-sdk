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
import { CreateActionVerifyVerifiedDomainsResponseStatus } from "./CreateActionVerifyVerifiedDomainsResponseStatus.js";

export const CreateActionVerifyVerifiedDomainsResponse: core.serialization.ObjectSchema<
    serializers.CreateActionVerifyVerifiedDomainsResponse.Raw,
    Mailchimp.CreateActionVerifyVerifiedDomainsResponse
> = core.serialization.object({
    authenticated: core.serialization.boolean().optional(),
    domain: core.serialization.string().optional(),
    isFreeEmailProvider: core.serialization.property("is_free_email_provider", core.serialization.boolean().optional()),
    status: CreateActionVerifyVerifiedDomainsResponseStatus.optional(),
    verificationEmail: core.serialization.property("verification_email", core.serialization.string().optional()),
    verificationSent: core.serialization.property("verification_sent", core.serialization.date().optional()),
    verified: core.serialization.boolean().optional(),
});

export declare namespace CreateActionVerifyVerifiedDomainsResponse {
    export interface Raw {
        authenticated?: boolean | null;
        domain?: string | null;
        is_free_email_provider?: boolean | null;
        status?: CreateActionVerifyVerifiedDomainsResponseStatus.Raw | null;
        verification_email?: string | null;
        verification_sent?: string | null;
        verified?: boolean | null;
    }
}
