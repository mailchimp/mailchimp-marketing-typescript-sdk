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
 * This object represents a link from the resource where it is found to another resource or action that may be performed.
 */
export interface ListFacebookAdEcommerceProductActivityReportingResponseLinksItem {
    /** This property contains a fully-qualified URL that can be called to retrieve the linked resource or perform the linked action. */
    href?: string;
    /** The HTTP method that should be used when accessing the URL defined in 'href'. */
    method?: Mailchimp.ListFacebookAdEcommerceProductActivityReportingResponseLinksItemMethod;
    /** As with an HTML 'rel' attribute, this describes the type of link. */
    rel?: string;
    /** For HTTP methods that can receive bodies (POST and PUT), this is a URL representing the schema that the body should conform to. */
    schema?: string;
    /** For GETs, this is a URL representing the schema that the response should conform to. */
    targetSchema?: string;
}
