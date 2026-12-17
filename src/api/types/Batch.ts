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
 * The status of a batch request
 */
export interface Batch {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.BatchLinksItem[];
    /** The date and time when all operations in the batch request completed in ISO 8601 format. */
    completedAt?: Mailchimp.BatchCompletedAt;
    /** The number of completed operations that returned an error. */
    erroredOperations?: number;
    /** The number of completed operations. This includes operations that returned an error. */
    finishedOperations?: number;
    /** A string that uniquely identifies this batch request. */
    id?: string;
    /** The URL of the gzipped archive of the results of all the operations. */
    responseBodyUrl?: string;
    /** The status of the batch call. [Learn more](https://mailchimp.com/developer/marketing/guides/run-async-requests-batch-endpoint/#check-the-status-of-a-batch-operation) about the batch operation status. */
    status?: Mailchimp.BatchStatus;
    /** The date and time when the server received the batch request in ISO 8601 format. */
    submittedAt?: Date;
    /** The total number of operations to complete as part of this batch request. For GET requests requiring pagination, each page counts as a separate operation. */
    totalOperations?: number;
}
