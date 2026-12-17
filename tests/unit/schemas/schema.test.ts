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

import {
    boolean,
    discriminant,
    list,
    number,
    object,
    string,
    stringLiteral,
    union,
} from "../../../src/core/schemas/builders";
import { booleanLiteral } from "../../../src/core/schemas/builders/literals/booleanLiteral";
import { property } from "../../../src/core/schemas/builders/object/property";
import { itSchema } from "./utils/itSchema";

describe("Schema", () => {
    itSchema(
        "large nested object",
        object({
            a: string(),
            b: stringLiteral("b value"),
            c: property(
                "raw_c",
                list(
                    object({
                        animal: union(discriminant("type", "_type"), {
                            dog: object({ value: boolean() }),
                            cat: object({ value: property("raw_cat", number()) }),
                        }),
                    }),
                ),
            ),
            d: property("raw_d", boolean()),
            e: booleanLiteral(true),
        }),
        {
            raw: {
                a: "hello",
                b: "b value",
                raw_c: [
                    {
                        animal: {
                            _type: "dog",
                            value: true,
                        },
                    },
                    {
                        animal: {
                            _type: "cat",
                            raw_cat: 42,
                        },
                    },
                ],
                raw_d: false,
                e: true,
            },
            parsed: {
                a: "hello",
                b: "b value",
                c: [
                    {
                        animal: {
                            type: "dog",
                            value: true,
                        },
                    },
                    {
                        animal: {
                            type: "cat",
                            value: 42,
                        },
                    },
                ],
                d: false,
                e: true,
            },
        },
    );
});
