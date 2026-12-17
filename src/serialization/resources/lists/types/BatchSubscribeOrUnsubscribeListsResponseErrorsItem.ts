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
import { BatchSubscribeOrUnsubscribeListsResponseErrorsItemErrorCode } from "./BatchSubscribeOrUnsubscribeListsResponseErrorsItemErrorCode.js";

export const BatchSubscribeOrUnsubscribeListsResponseErrorsItem: core.serialization.ObjectSchema<
    serializers.BatchSubscribeOrUnsubscribeListsResponseErrorsItem.Raw,
    Mailchimp.BatchSubscribeOrUnsubscribeListsResponseErrorsItem
> = core.serialization.object({
    emailAddress: core.serialization.property("email_address", core.serialization.string().optional()),
    error: core.serialization.string().optional(),
    errorCode: core.serialization.property(
        "error_code",
        BatchSubscribeOrUnsubscribeListsResponseErrorsItemErrorCode.optional(),
    ),
    field: core.serialization.string().optional(),
    fieldMessage: core.serialization.property("field_message", core.serialization.string().optional()),
});

export declare namespace BatchSubscribeOrUnsubscribeListsResponseErrorsItem {
    export interface Raw {
        email_address?: string | null;
        error?: string | null;
        error_code?: BatchSubscribeOrUnsubscribeListsResponseErrorsItemErrorCode.Raw | null;
        field?: string | null;
        field_message?: string | null;
    }
}
