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

/* eslint-disable vi/no-export */
import type { Schema, SchemaOptions, ValidationError } from "../../../../src/core/schemas/Schema";

export function itValidate<Raw, Parsed>(
    title: string,
    schema: Schema<Raw, Parsed>,
    input: unknown,
    errors: ValidationError[],
    opts?: SchemaOptions,
): void {
    // eslint-disable-next-line vi/valid-title
    describe("parse()", () => {
        itValidateParse(title, schema, input, errors, opts);
    });
    describe("json()", () => {
        itValidateJson(title, schema, input, errors, opts);
    });
}

export function itValidateParse<Raw, Parsed>(
    title: string,
    schema: Schema<Raw, Parsed>,
    raw: unknown,
    errors: ValidationError[],
    opts?: SchemaOptions,
): void {
    describe("parse", () => {
        // eslint-disable-next-line vi/valid-title
        it(title, async () => {
            const maybeValid = await schema.parse(raw, opts);
            if (maybeValid.ok) {
                throw new Error("Value passed validation");
            }
            expect(maybeValid.errors).toStrictEqual(errors);
        });
    });
}

export function itValidateJson<Raw, Parsed>(
    title: string,
    schema: Schema<Raw, Parsed>,
    parsed: unknown,
    errors: ValidationError[],
    opts?: SchemaOptions,
): void {
    describe("json", () => {
        // eslint-disable-next-line vi/valid-title
        it(title, async () => {
            const maybeValid = await schema.json(parsed, opts);
            if (maybeValid.ok) {
                throw new Error("Value passed validation");
            }
            expect(maybeValid.errors).toStrictEqual(errors);
        });
    });
}
