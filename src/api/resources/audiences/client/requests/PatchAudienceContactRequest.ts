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
 *         audienceId: "audience_id",
 *         contactId: "contact_id"
 *     }
 */
export interface PatchAudienceContactRequest {
    /** The unique ID for the audience. */
    audienceId: string;
    /** The unique id for the contact. */
    contactId: string;
    /** Defines how merge field validation is handled. When set to `ignore_required_checks`, the API does not raise an error if required merge fields are missing from the request. When set to `strict`, the API enforces validation and returns an error if any required merge field is not provided. If this setting is omitted, `strict` is applied by default. */
    mergeFieldValidationMode?: Mailchimp.PatchAudienceContactRequestMergeFieldValidationMode;
    /** Indicates the data processing mode. In `historical` mode, contact data changes do not trigger automations, webhooks or single opt-in or double opt-in workflows. In `live` mode, such changes do trigger them. */
    dataMode?: Mailchimp.PatchAudienceContactRequestDataMode;
    emailChannel?: Mailchimp.PatchAudienceContactRequestEmailChannel;
    /** The contact's detected language. */
    language?: string;
    /** A dictionary of merge fields where the keys are the merge tags. See the [Merge Fields documentation](https://mailchimp.com/developer/marketing/docs/merge-fields/#structure) for more about the structure. */
    mergeFields?: Record<string, Mailchimp.PatchAudienceContactRequestMergeFieldsValue>;
    smsChannel?: Mailchimp.PatchAudienceContactRequestSmsChannel;
    /** An array of tags to add to the contact. Accepts tag name strings or objects with name and status. This operation is append-only; existing tags will be preserved, and only new tags from this array will be added. */
    tags?: Mailchimp.PatchAudienceContactRequestTagsItem[];
}
