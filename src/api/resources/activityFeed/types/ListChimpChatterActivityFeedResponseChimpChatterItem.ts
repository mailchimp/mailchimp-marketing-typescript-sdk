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
 * A Chimp Chatter message
 */
export interface ListChimpChatterActivityFeedResponseChimpChatterItem {
    /** If it exists, campaign ID for the associated campaign */
    campaignId?: string;
    /** If it exists, list ID for the associated list */
    listId?: string;
    message?: string;
    title?: string;
    /** The type of activity */
    type?: Mailchimp.ListChimpChatterActivityFeedResponseChimpChatterItemType;
    /** The date and time this activity was updated. */
    updateTime?: Date;
    /** URL to a report that includes this activity */
    url?: string;
}
