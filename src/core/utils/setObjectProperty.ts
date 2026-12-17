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

/**
 * Returns a copy of object with the value at path set. If a portion of path doesn’t exist it’s created.
 * Each object along path is shallow-copied, so the original object (and any nested objects it
 * shares with the copy) is never modified. This is inspired by Lodash's set function, but is
 * simplified to accommodate our use case. For more details, see https://lodash.com/docs/4.17.15#set.
 *
 * @param object The object to copy.
 * @param path The path of the property to set.
 * @param value The value to set.
 * @return Returns the updated copy of object.
 */
export function setObjectProperty<T extends object>(object: T, path: string, value: any): T {
    if (object == null) {
        return object;
    }

    const keys: string[] = path.split(".");
    if (keys.length === 0) {
        // Invalid path; do nothing.
        return object;
    }

    const result: Record<string, any> = { ...object };
    let current: Record<string, any> = result;
    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (key == null) {
            // Unreachable.
            continue;
        }
        const next = current[key];
        if (Array.isArray(next)) {
            current[key] = [...next];
        } else {
            current[key] = next != null && typeof next === "object" ? { ...next } : {};
        }
        current = current[key] as Record<string, any>;
    }

    const lastKey = keys[keys.length - 1];
    if (lastKey == null) {
        // Unreachable.
        return result as T;
    }

    current[lastKey] = value;
    return result as T;
}
