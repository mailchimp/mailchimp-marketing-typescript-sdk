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
 * [RSS](https://mailchimp.com/help/share-your-blog-posts-with-mailchimp/) options for a campaign.
 */
export interface CampaignsRssOpts {
    /** Whether to add CSS to images in the RSS feed to constrain their width in campaigns. */
    constrainRssImg?: boolean;
    /** The URL for the RSS feed. */
    feedUrl?: string;
    /** The frequency of the RSS Campaign. */
    frequency?: Mailchimp.CampaignsRssOptsFrequency;
    /** The date the campaign was last sent. */
    lastSent?: Date;
    /** The schedule for sending the RSS Campaign. */
    schedule?: Mailchimp.CampaignsRssOptsSchedule;
}
