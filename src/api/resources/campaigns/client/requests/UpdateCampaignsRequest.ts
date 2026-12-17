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
 *         campaignId: "campaign_id"
 *     }
 */
export interface UpdateCampaignsRequest {
    /** The unique id for the campaign. */
    campaignId: string;
    /** List settings for the campaign. */
    recipients?: Mailchimp.UpdateCampaignsRequestRecipients;
    /** [RSS](https://mailchimp.com/help/share-your-blog-posts-with-mailchimp/) options for a campaign. */
    rssOpts?: Mailchimp.UpdateCampaignsRequestRssOpts;
    /** The settings for your campaign, including subject, from name, reply-to address, and more. */
    settings?: Mailchimp.UpdateCampaignsRequestSettings;
    /** The preview for the campaign, rendered by social networks like Facebook and Twitter. [Learn more](https://mailchimp.com/help/enable-and-customize-social-cards/). */
    socialCard?: Mailchimp.UpdateCampaignsRequestSocialCard;
    tracking?: Mailchimp.CampaignTrackingOptions;
    /** The settings specific to A/B test campaigns. */
    variateSettings?: Mailchimp.UpdateCampaignsRequestVariateSettings;
}
