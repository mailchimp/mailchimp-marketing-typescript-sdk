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

export interface FacebookAdRecipientsSegmentsExcludedItem {
    /** The id of the excluded segment. Advanced segments use their UUID, which can be sent back in a request; saved and static segments use their integer id as a string. Segments the API can only keep, such as `custom` conditions, have no id; send them back as listed to keep them. */
    id?: string;
    /** The name of the excluded segment. */
    name?: string;
    /** The kind of segment, such as `saved`, `static`, `saved_pro`, `prebuilt` or `external`. */
    type?: string;
}
