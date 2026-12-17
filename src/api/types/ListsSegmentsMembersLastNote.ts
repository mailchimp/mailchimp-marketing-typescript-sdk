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
 * The most recent Note added about this member.
 */
export interface ListsSegmentsMembersLastNote {
    /** The date and time the note was created in ISO 8601 format. */
    createdAt?: Date;
    /** The author of the note. */
    createdBy?: string;
    /** The content of the note. */
    note?: string;
    /** The note id. */
    noteId?: number;
}
