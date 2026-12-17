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
 * An individual folder listed in the File Manager.
 */
export interface ListFoldersFileManagerResponseFoldersItem {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ListFoldersFileManagerResponseFoldersItemLinksItem[];
    /** The date and time a file was added to the File Manager in ISO 8601 format. */
    createdAt?: Date;
    /** The username of the profile that created the folder. */
    createdBy?: string;
    /** The number of files in the folder. */
    fileCount?: number;
    /** The unique id for the folder. */
    id?: number;
    /** The name of the folder. */
    name?: string;
}
