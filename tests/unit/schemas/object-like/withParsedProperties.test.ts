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

import { object, property, string, stringLiteral } from "../../../../src/core/schemas/builders";

describe("withParsedProperties", () => {
    it("Added properties included on parsed object", async () => {
        const schema = object({
            foo: property("raw_foo", string()),
            bar: stringLiteral("bar"),
        }).withParsedProperties({
            printFoo: (parsed) => () => parsed.foo,
            printHelloWorld: () => () => "Hello world",
            helloWorld: "Hello world",
        });

        const parsed = await schema.parse({ raw_foo: "value of foo", bar: "bar" });
        if (!parsed.ok) {
            throw new Error("Failed to parse");
        }
        expect(parsed.value.printFoo()).toBe("value of foo");
        expect(parsed.value.printHelloWorld()).toBe("Hello world");
        expect(parsed.value.helloWorld).toBe("Hello world");
    });

    it("Added property is removed on raw object", async () => {
        const schema = object({
            foo: property("raw_foo", string()),
            bar: stringLiteral("bar"),
        }).withParsedProperties({
            printFoo: (parsed) => () => parsed.foo,
        });

        const original = { raw_foo: "value of foo", bar: "bar" } as const;
        const parsed = await schema.parse(original);
        if (!parsed.ok) {
            throw new Error("Failed to parse()");
        }

        const raw = await schema.json(parsed.value);

        if (!raw.ok) {
            throw new Error("Failed to json()");
        }

        expect(raw.value).toEqual(original);
    });

    describe("compile", () => {
        // eslint-disable-next-line vi/expect-expect
        it("doesn't compile with non-object schema", () => {
            () =>
                object({
                    foo: string(),
                })
                    // @ts-expect-error
                    .withParsedProperties(42);
        });
    });
});
