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

import type * as Mailchimp from "../../../../../api/index.js";
import * as core from "../../../../../core/index.js";
import type * as serializers from "../../../../index.js";
import { UpdateListsRequestCampaignDefaults } from "../../types/UpdateListsRequestCampaignDefaults.js";
import { UpdateListsRequestContact } from "../../types/UpdateListsRequestContact.js";

export const UpdateListsRequest: core.serialization.Schema<
    serializers.UpdateListsRequest.Raw,
    Omit<Mailchimp.UpdateListsRequest, "listId">
> = core.serialization.object({
    campaignDefaults: core.serialization.property("campaign_defaults", UpdateListsRequestCampaignDefaults.optional()),
    contact: UpdateListsRequestContact.optional(),
    doubleOptin: core.serialization.property("double_optin", core.serialization.boolean().optional()),
    emailTypeOption: core.serialization.property("email_type_option", core.serialization.boolean().optional()),
    marketingPermissions: core.serialization.property("marketing_permissions", core.serialization.boolean().optional()),
    name: core.serialization.string().optional(),
    notifyOnSubscribe: core.serialization.property("notify_on_subscribe", core.serialization.string().optional()),
    notifyOnUnsubscribe: core.serialization.property("notify_on_unsubscribe", core.serialization.string().optional()),
    permissionReminder: core.serialization.property("permission_reminder", core.serialization.string().optional()),
    useArchiveBar: core.serialization.property("use_archive_bar", core.serialization.boolean().optional()),
});

export declare namespace UpdateListsRequest {
    export interface Raw {
        campaign_defaults?: UpdateListsRequestCampaignDefaults.Raw | null;
        contact?: UpdateListsRequestContact.Raw | null;
        double_optin?: boolean | null;
        email_type_option?: boolean | null;
        marketing_permissions?: boolean | null;
        name?: string | null;
        notify_on_subscribe?: string | null;
        notify_on_unsubscribe?: string | null;
        permission_reminder?: string | null;
        use_archive_bar?: boolean | null;
    }
}
