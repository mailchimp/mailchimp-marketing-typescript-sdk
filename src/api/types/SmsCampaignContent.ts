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
 * The content of an SMS campaign.
 */
export interface SmsCampaignContent {
    /** The SMS message body. */
    messageBody?: string;
    /** The estimated number of message segments this content will use. */
    estimatedSegments?: number;
    /** The merge fields used in the message body. */
    mergeFields?: string[];
    /** Attached images or files. */
    media?: Mailchimp.SmsCampaignContentMediaItem[];
    /** The source that created or imported this content. */
    source?: Mailchimp.SmsCampaignContentSource;
    /** Additional content properties. */
    properties?: Mailchimp.SmsCampaignContentProperties;
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.SmsCampaignContentLinksItem[];
}
