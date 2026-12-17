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
 * An account export.
 */
export interface ListAccountExportsResponseExportsItem {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListAccountExportsResponseExportsItemLinksItem[];
    /** If the export is finished, the download URL for an export. URLs are only valid for 90 days after the export completes. */
    downloadUrl?: string;
    /** The ID for the export. */
    exportId?: number;
    /** If finished, the finish time for the export. */
    finished?: Date;
    /** The size of the uncompressed export in bytes. */
    sizeInBytes?: number;
    /** Start time for the export. */
    started?: Date;
}
