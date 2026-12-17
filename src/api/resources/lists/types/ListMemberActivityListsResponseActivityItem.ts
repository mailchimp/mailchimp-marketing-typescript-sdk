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
 * Member activity events.
 */
export interface ListMemberActivityListsResponseActivityItem {
    /** The type of action recorded for the subscriber. */
    action?: string;
    /** The web-based ID for the campaign. */
    campaignId?: string;
    /** The ID of the parent campaign. */
    parentCampaign?: string;
    /** The date and time recorded for the action. */
    timestamp?: Date;
    /** If set, the campaign's title. */
    title?: string;
    /** The type of campaign that was sent. */
    type?: string;
    /** For clicks, the URL the subscriber clicked on. */
    url?: string;
}
