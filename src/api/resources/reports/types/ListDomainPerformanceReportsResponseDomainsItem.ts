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

/**
 * A single email domain's performance
 */
export interface ListDomainPerformanceReportsResponseDomainsItem {
    /** The number of bounces at a domain. */
    bounces?: number;
    /** The percentage of total bounces from this domain. */
    bouncesPct?: number;
    /** The number of clicks for a domain. */
    clicks?: number;
    /** The percentage of total clicks from this domain. */
    clicksPct?: number;
    /** The number of successful deliveries for a domain. */
    delivered?: number;
    /** The name of the domain (gmail.com, hotmail.com, yahoo.com). */
    domain?: string;
    /** The percentage of total emails that went to this domain. */
    emailsPct?: number;
    /** The number of emails sent to that specific domain. */
    emailsSent?: number;
    /** The number of opens for a domain. */
    opens?: number;
    /** The percentage of total opens from this domain. */
    opensPct?: number;
    /** The total number of unsubscribes for a domain. */
    unsubs?: number;
    /** The percentage of total unsubscribes from this domain. */
    unsubsPct?: number;
}
