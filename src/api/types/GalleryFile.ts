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

import type * as Mailchimp from "../index.js";

/**
 * An individual file listed in the File Manager.
 */
export interface GalleryFile {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.GalleryFileLinksItem[];
    /** The date and time a file was added to the File Manager in ISO 8601 format. */
    createdAt?: Date;
    /** The username of the profile that uploaded the file. */
    createdBy?: string;
    /** The id of the folder. */
    folderId?: number;
    /** The url of the full-size file. */
    fullSizeUrl?: string;
    /** The height of an image. */
    height?: number;
    /** The unique id of the file. */
    id?: number;
    /** The name of the file. */
    name?: string;
    /** The size of the file in bytes. */
    size?: number;
    /** The url of the thumbnail preview. */
    thumbnailUrl?: string;
    /** The type of file in the File Manager. */
    type?: Mailchimp.GalleryFileType;
    /** The width of the image. */
    width?: number;
}
