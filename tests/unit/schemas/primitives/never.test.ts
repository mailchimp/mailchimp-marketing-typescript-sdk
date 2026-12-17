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

import { never } from "../../../../src/core/schemas/builders";

describe("never", () => {
    it("always fails to parse", () => {
        const schema = never();
        const result = schema.parse("test");
        expect(result.ok).toBe(false);
        if (!result.ok) {
            expect(result.errors).toHaveLength(1);
            expect(result.errors[0]?.message).toBe("Expected never");
        }
    });

    it("always fails to json", () => {
        const schema = never();
        const result = schema.json("test");
        expect(result.ok).toBe(false);
        if (!result.ok) {
            expect(result.errors).toHaveLength(1);
            expect(result.errors[0]?.message).toBe("Expected never");
        }
    });

    it("fails with any value including undefined", () => {
        const schema = never();
        expect(schema.parse(undefined).ok).toBe(false);
        expect(schema.parse(null).ok).toBe(false);
        expect(schema.parse(0).ok).toBe(false);
        expect(schema.parse("").ok).toBe(false);
        expect(schema.parse({}).ok).toBe(false);
        expect(schema.parse([]).ok).toBe(false);
    });

    it("works when called without options parameter", () => {
        const schema = never();
        // This tests that the default = {} parameter works correctly
        const result = schema.parse("test");
        expect(result.ok).toBe(false);
        if (!result.ok) {
            expect(result.errors).toHaveLength(1);
            expect(result.errors[0]?.message).toBe("Expected never");
            expect(result.errors[0]?.path).toEqual([]);
        }
    });

    it("succeeds with skipValidation", () => {
        const schema = never();
        const result = schema.parse("test", { skipValidation: true });
        expect(result.ok).toBe(true);
        if (result.ok) {
            expect(result.value).toBe("test");
        }
    });
});
