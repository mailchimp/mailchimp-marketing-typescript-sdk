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
import { ListEepurlReportsResponseTwitterStatusesItem } from "./ListEepurlReportsResponseTwitterStatusesItem.js";

export const ListEepurlReportsResponseTwitter: core.serialization.ObjectSchema<
    serializers.ListEepurlReportsResponseTwitter.Raw,
    Mailchimp.ListEepurlReportsResponseTwitter
> = core.serialization.object({
    firstTweet: core.serialization.property("first_tweet", core.serialization.string().optional()),
    lastTweet: core.serialization.property("last_tweet", core.serialization.string().optional()),
    retweets: core.serialization.number().optional(),
    statuses: core.serialization.list(ListEepurlReportsResponseTwitterStatusesItem).optional(),
    tweets: core.serialization.number().optional(),
});

export declare namespace ListEepurlReportsResponseTwitter {
    export interface Raw {
        first_tweet?: string | null;
        last_tweet?: string | null;
        retweets?: number | null;
        statuses?: ListEepurlReportsResponseTwitterStatusesItem.Raw[] | null;
        tweets?: number | null;
    }
}
