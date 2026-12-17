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

import { fromJson } from "../json.js";
import { getBinaryResponse } from "./BinaryResponse.js";

// Pins the upstream Response so undici's FinalizationRegistry can't GC it and cancel the body stream.
function retainResponse(target: object, response: Response): void {
    Object.defineProperty(target, "__fern_response_ref", {
        value: response,
        enumerable: false,
        configurable: true,
        writable: false,
    });
}

export type ResponseBodyError = {
    ok: false;
    error: { reason: "non-json"; statusCode: number; rawBody: string } | { reason: "body-is-null"; statusCode: number };
};

const responseBodyErrors = new WeakSet<object>();

function responseBodyError(error: ResponseBodyError["error"]): ResponseBodyError {
    const record: ResponseBodyError = { ok: false, error };
    responseBodyErrors.add(record);
    return record;
}

/**
 * Returns true when `value` is a failure record created by `getResponseBody` (for example malformed JSON),
 * as opposed to a parsed JSON body that happens to have the same shape.
 */
export function isResponseBodyError(value: unknown): value is ResponseBodyError {
    return typeof value === "object" && value != null && responseBodyErrors.has(value);
}

export async function getResponseBody(response: Response, responseType?: string): Promise<unknown> {
    switch (responseType) {
        case "binary-response":
            return getBinaryResponse(response);
        case "blob":
            return await response.blob();
        case "arrayBuffer":
            return await response.arrayBuffer();
        case "sse":
            if (response.body == null) {
                return responseBodyError({
                    reason: "body-is-null",
                    statusCode: response.status,
                });
            }
            retainResponse(response.body, response);
            return response.body;
        case "streaming":
            if (response.body == null) {
                return responseBodyError({
                    reason: "body-is-null",
                    statusCode: response.status,
                });
            }

            retainResponse(response.body, response);
            return response.body;

        case "text":
            return await response.text();
    }

    // if responseType is "json" or not specified, try to parse as JSON
    const text = await response.text();
    if (text.length > 0) {
        try {
            const responseBody = fromJson(text);
            return responseBody;
        } catch (_err) {
            return responseBodyError({
                reason: "non-json",
                statusCode: response.status,
                rawBody: text,
            });
        }
    }
    return undefined;
}
