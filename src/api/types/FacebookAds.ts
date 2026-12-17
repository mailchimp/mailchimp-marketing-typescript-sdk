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

export interface FacebookAds extends Mailchimp.FacebookAd {
    emailSourceName?: string;
    /** The date and time the ad was ended in ISO 8601 format. */
    endTime?: Date;
    /** If the ad has a problem and needs attention. */
    needsAttention?: boolean;
    /** The date and time the ad was paused in ISO 8601 format. */
    pausedAt?: Date;
    /** The URL of the thumbnail for this outreach. */
    thumbnail?: string;
    wasCanceledByFacebook?: boolean;
    /** Audience settings */
    audience?: Mailchimp.FacebookAdsAudience;
    budget?: Mailchimp.FacebookAdsBudget;
    /** Channel settings */
    channel?: Mailchimp.FacebookAdsChannel;
    content?: Mailchimp.FacebookAdsContent;
    /** Check if this ad is connected to a facebook page */
    feedback?: Mailchimp.FacebookAdsFeedback;
    /** Check if this ad has audience setup */
    hasAudience?: boolean;
    /** Check if this ad has content */
    hasContent?: boolean;
    /** Check if this ad is connected to a facebook page */
    isConnected?: boolean;
    /** Connected Site */
    site?: Mailchimp.FacebookAdsSite;
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.FacebookAdsLinksItem[];
}
