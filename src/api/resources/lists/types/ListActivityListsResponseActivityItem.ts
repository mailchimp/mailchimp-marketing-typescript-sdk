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
 * One day's worth of list activity. Doesn't include Automation activity.
 */
export interface ListActivityListsResponseActivityItem {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListActivityListsResponseActivityItemLinksItem[];
    /** The date for the activity summary. */
    day?: string;
    /** The total number of emails sent on the date for the activity summary. */
    emailsSent?: number;
    /** The number of hard bounces. */
    hardBounce?: number;
    /** The number of subscribers who may have been added outside of the [double opt-in process](https://mailchimp.com/help/about-double-opt-in/), such as imports or API activity. */
    otherAdds?: number;
    /** The number of subscribers who may have been removed outside of unsubscribing or reporting an email as spam (for example, deleted subscribers). */
    otherRemoves?: number;
    /** The number of clicks. */
    recipientClicks?: number;
    /** The number of soft bounces */
    softBounce?: number;
    /** The number of subscribes. */
    subs?: number;
    /** The number of unique opens. */
    uniqueOpens?: number;
    /** The number of unsubscribes. */
    unsubs?: number;
}
