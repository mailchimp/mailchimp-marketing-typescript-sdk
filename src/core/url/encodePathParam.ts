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

export function encodePathParam(
    param: unknown,
    InvalidPathParameterError?: new (args: { message: string }) => Error,
): string {
    if (param === null) {
        return "null";
    }
    const typeofParam = typeof param;
    switch (typeofParam) {
        case "undefined":
            return "undefined";
        case "string":
        case "number":
        case "boolean":
            break;
        default:
            param = String(param);
            break;
    }
    const encoded = encodeURIComponent(param as string | number | boolean);
    // "." and ".." are dot segments: URL resolution would remove them and send the request to a different path.
    if (encoded === "." || encoded === "..") {
        const message = `Invalid path parameter "${encoded}": "." and ".." are not allowed because they change the request path.`;
        throw InvalidPathParameterError != null ? new InvalidPathParameterError({ message }) : new Error(message);
    }
    return encoded;
}
