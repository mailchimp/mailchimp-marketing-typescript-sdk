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
 * The metadata of a segment in the segment list. It does not include the `definition` or a member count. In this API version, Mailchimp does not change or remove existing fields, but Mailchimp can add new fields. Make sure that your client ignores fields that it does not know.
 */
export interface GetSegmentListResponseSegmentsItem {
    /** The date and time when Mailchimp created the segment, in ISO 8601 format. */
    createdAt?: Date;
    /** The unique ID of the segment. Do not parse or change this value. Use it exactly as you received it. */
    id?: string;
    /** The unique ID of the list that contains the segment. */
    listId?: string;
    /** If true, you can read, count, and snapshot the segment, but you cannot update or delete it. Segments that other Mailchimp tools made, for example Google Analytics segments, are read-only. A read-only segment does not have a definition. */
    readOnly?: boolean;
    /** The name of the segment. */
    name?: string;
}
