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
 * Information about a specific connected site.
 */
export interface ConnectedSite {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ConnectedSiteLinksItem[];
    /** The date and time the connected site was created in ISO 8601 format. */
    createdAt?: Date;
    /** The connected site domain. */
    domain?: string;
    /** The unique identifier for the site. */
    foreignId?: string;
    /** Whether the Mailchimp tracking pixel is enabled for this connected site. */
    isPixelEnabled?: boolean;
    /** The unique identifier for the list associated with the connected site, if any. Required before enabling the Mailchimp tracking pixel. */
    listId?: string;
    /** The platform of the connected site. */
    platform?: string;
    /** The script used to connect your site with Mailchimp. */
    siteScript?: Mailchimp.ConnectedSiteSiteScript;
    /** The unique identifier for the ecommerce store that's associated with the connected site (if any). The store_id for a specific connected site can't change. */
    storeId?: string;
    /** The date and time the connected site was last updated in ISO 8601 format. */
    updatedAt?: Date;
}
