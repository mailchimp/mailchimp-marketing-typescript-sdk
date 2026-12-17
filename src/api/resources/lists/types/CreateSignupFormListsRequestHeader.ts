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
 * Options for customizing your signup form header.
 */
export interface CreateSignupFormListsRequestHeader {
    /** Image alignment. */
    imageAlign?: Mailchimp.CreateSignupFormListsRequestHeaderImageAlign;
    /** Alt text for the image. */
    imageAlt?: string;
    /** Image border color. */
    imageBorderColor?: string;
    /** Image border style. */
    imageBorderStyle?: Mailchimp.CreateSignupFormListsRequestHeaderImageBorderStyle;
    /** Image border width. */
    imageBorderWidth?: string;
    /** Image height, in pixels. */
    imageHeight?: string;
    /** The URL that the header image will link to. */
    imageLink?: string;
    /** Image link target. */
    imageTarget?: Mailchimp.CreateSignupFormListsRequestHeaderImageTarget;
    /** Header image URL. */
    imageUrl?: string;
    /** Image width, in pixels. */
    imageWidth?: string;
    /** Header text. */
    text?: string;
}
