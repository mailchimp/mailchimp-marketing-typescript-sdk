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
 * @example
 *     {
 *         name: "name",
 *         listId: 1
 *     }
 */
export interface CreateSmsCampaignsRequest {
    /** The name of the campaign. */
    name: string;
    /** The numeric ID of the list to send the campaign to. */
    listId: number;
    /** The ID of the folder to place this campaign in. */
    folderId?: string;
    /** The segment IDs to target for this campaign. */
    segments?: number[];
    /** The segment IDs to exclude from this campaign. */
    excludedSegments?: number[];
}
