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
 * A single instance of a goal activity.
 */
export interface ListMemberGoalsListsResponseGoalsItem {
    /** Any extra data passed with the Goal event. */
    data?: string;
    /** The name/type of Goal event triggered. */
    event?: string;
    /** The id for a Goal event. */
    goalId?: number;
    /** The date and time the user last triggered the Goal event in ISO 8601 format. */
    lastVisitedAt?: Date;
}
