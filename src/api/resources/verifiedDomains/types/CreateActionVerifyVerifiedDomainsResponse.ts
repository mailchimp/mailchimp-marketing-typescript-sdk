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
 * The verified domains currently on the account.
 */
export interface CreateActionVerifyVerifiedDomainsResponse {
    /** Whether domain authentication is enabled for this domain. */
    authenticated?: boolean;
    /** The name of this domain. */
    domain?: string;
    /** Returns whether the domain used is a public / free email provider. See [Limitations of Free Email Addresses](https://mailchimp.com/help/limitations-of-free-email-addresses/) for more details. */
    isFreeEmailProvider?: boolean;
    /** The Domain's current status. */
    status?: Mailchimp.CreateActionVerifyVerifiedDomainsResponseStatus;
    /** The e-mail address receiving the two-factor challenge for this domain. */
    verificationEmail?: string;
    /** The date/time that the two-factor challenge was sent to the verification email. */
    verificationSent?: Date;
    /** Whether the domain has been verified for sending. */
    verified?: boolean;
}
