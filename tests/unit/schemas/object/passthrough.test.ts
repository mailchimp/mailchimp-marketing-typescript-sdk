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

import { object, string, stringLiteral } from "../../../../src/core/schemas/builders";
import { itJson, itParse, itSchema } from "../utils/itSchema";
import { itValidate } from "../utils/itValidate";

describe("passthrough", () => {
    const baseSchema = object({
        foo: string(),
        bar: stringLiteral("bar"),
    });

    describe("parse", () => {
        itParse("includes unknown values", baseSchema.passthrough(), {
            raw: {
                foo: "hello",
                bar: "bar",
                baz: "extra",
            },
            parsed: {
                foo: "hello",
                bar: "bar",
                baz: "extra",
            },
        });

        itValidate(
            "preserves schema validation",
            baseSchema.passthrough(),
            {
                foo: 123,
                bar: "bar",
                baz: "extra",
            },
            [
                {
                    path: ["foo"],
                    message: "Expected string. Received 123.",
                },
            ],
        );
    });

    describe("json", () => {
        itJson("includes unknown values", baseSchema.passthrough(), {
            raw: {
                foo: "hello",
                bar: "bar",

                baz: "extra",
            },
            parsed: {
                foo: "hello",
                bar: "bar",

                baz: "extra",
            },
        });

        itValidate(
            "preserves schema validation",
            baseSchema.passthrough(),
            {
                foo: "hello",
                bar: "wrong",
                baz: "extra",
            },
            [
                {
                    path: ["bar"],
                    message: 'Expected "bar". Received "wrong".',
                },
            ],
        );
    });

    itSchema("preserves schema validation in both directions", baseSchema.passthrough(), {
        raw: {
            foo: "hello",
            bar: "bar",
            extra: 42,
        },
        parsed: {
            foo: "hello",
            bar: "bar",
            extra: 42,
        },
    });
});
