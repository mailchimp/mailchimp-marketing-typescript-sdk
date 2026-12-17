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
 * A summary of Twitter activity for a campaign.
 */
export interface ListEepurlReportsResponseTwitter {
    /** The day and time of the first recorded tweet with a link to the campaign. */
    firstTweet?: string;
    /** The day and time of the last recorded tweet with a link to the campaign. */
    lastTweet?: string;
    /** The number of retweets that include a link to the campaign. */
    retweets?: number;
    /** A summary of tweets that include a link to the campaign. */
    statuses?: Mailchimp.ListEepurlReportsResponseTwitterStatusesItem[];
    /** The number of tweets including a link to the campaign. */
    tweets?: number;
}
