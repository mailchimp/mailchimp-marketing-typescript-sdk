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

/* eslint-disable no-console */
import { boolean, number, object, property, string, undiscriminatedUnion } from "../../../src/core/schemas/builders";

describe("skipValidation", () => {
    it("allows data that doesn't conform to the schema", async () => {
        const warningLogs: string[] = [];
        const originalConsoleWarn = console.warn;
        console.warn = (...args) => warningLogs.push(args.join(" "));

        const schema = object({
            camelCase: property("snake_case", string()),
            numberProperty: number(),
            requiredProperty: boolean(),
            anyPrimitive: undiscriminatedUnion([string(), number(), boolean()]),
        });

        const parsed = await schema.parse(
            {
                snake_case: "hello",
                numberProperty: "oops",
                anyPrimitive: true,
            },
            {
                skipValidation: true,
            },
        );

        expect(parsed).toEqual({
            ok: true,
            value: {
                camelCase: "hello",
                numberProperty: "oops",
                anyPrimitive: true,
            },
        });

        expect(warningLogs).toEqual([
            `Failed to validate.
  - numberProperty: Expected number. Received "oops".`,
        ]);

        console.warn = originalConsoleWarn;
    });
});
