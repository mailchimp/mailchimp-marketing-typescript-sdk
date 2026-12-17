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

import type * as Mailchimp from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { FacebookAdsContentAttachmentsItem } from "./FacebookAdsContentAttachmentsItem.js";

export const FacebookAdsContent: core.serialization.ObjectSchema<
    serializers.FacebookAdsContent.Raw,
    Mailchimp.FacebookAdsContent
> = core.serialization.object({
    attachments: core.serialization.list(FacebookAdsContentAttachmentsItem).optional(),
    callToAction: core.serialization.property("call_to_action", core.serialization.string().optional()),
    description: core.serialization.string().optional(),
    imageUrl: core.serialization.property("image_url", core.serialization.string().optional()),
    linkUrl: core.serialization.property("link_url", core.serialization.string().optional()),
    message: core.serialization.string().optional(),
    title: core.serialization.string().optional(),
});

export declare namespace FacebookAdsContent {
    export interface Raw {
        attachments?: FacebookAdsContentAttachmentsItem.Raw[] | null;
        call_to_action?: string | null;
        description?: string | null;
        image_url?: string | null;
        link_url?: string | null;
        message?: string | null;
        title?: string | null;
    }
}
