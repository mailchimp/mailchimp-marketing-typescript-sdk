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

import { object, string } from "../../../../src/core/schemas/builders";
import { itSchema } from "../utils/itSchema";

describe("getSchemaUtils", () => {
    describe("optional()", () => {
        itSchema("optional fields allow original schema", string().optional(), {
            raw: "hello",
            parsed: "hello",
        });

        itSchema("optional fields are not required", string().optional(), {
            raw: null,
            parsed: undefined,
        });
    });

    describe("transform()", () => {
        itSchema(
            "transform and untransform run correctly",
            string().transform({
                transform: (x) => `${x}X`,
                untransform: (x) => (x as string).slice(0, -1),
            }),
            {
                raw: "hello",
                parsed: "helloX",
            },
        );
    });

    describe("parseOrThrow()", () => {
        it("parses valid value", async () => {
            const value = string().parseOrThrow("hello");
            expect(value).toBe("hello");
        });

        it("throws on invalid value", async () => {
            const value = () => object({ a: string(), b: string() }).parseOrThrow({ a: 24 });
            expect(value).toThrowError('a: Expected string. Received 24.; Missing required key "b"');
        });
    });

    describe("jsonOrThrow()", () => {
        it("serializes valid value", async () => {
            const value = string().jsonOrThrow("hello");
            expect(value).toBe("hello");
        });

        it("throws on invalid value", async () => {
            const value = () => object({ a: string(), b: string() }).jsonOrThrow({ a: 24 });
            expect(value).toThrowError('a: Expected string. Received 24.; Missing required key "b"');
        });
    });

    describe("omitUndefined", () => {
        it("serializes undefined as null", async () => {
            const value = object({
                a: string().optional(),
                b: string().optional(),
            }).jsonOrThrow({
                a: "hello",
                b: undefined,
            });
            expect(value).toEqual({ a: "hello", b: null });
        });

        it("omits undefined values", async () => {
            const value = object({
                a: string().optional(),
                b: string().optional(),
            }).jsonOrThrow(
                {
                    a: "hello",
                    b: undefined,
                },
                {
                    omitUndefined: true,
                },
            );
            expect(value).toEqual({ a: "hello" });
        });
    });
});
