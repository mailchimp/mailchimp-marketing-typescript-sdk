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

import { date } from "../../../../src/core/schemas/builders/date";
import { itSchema } from "../utils/itSchema";
import { itValidateJson, itValidateParse } from "../utils/itValidate";

describe("date", () => {
    itSchema("converts between raw ISO string and parsed Date", date(), {
        raw: "2022-09-29T05:41:21.939Z",
        parsed: new Date("2022-09-29T05:41:21.939Z"),
    });

    itValidateParse("non-string", date(), 42, [
        {
            message: "Expected string. Received 42.",
            path: [],
        },
    ]);

    itValidateParse("non-ISO", date(), "hello world", [
        {
            message: 'Expected ISO 8601 date string. Received "hello world".',
            path: [],
        },
    ]);

    itValidateJson("non-Date", date(), "hello", [
        {
            message: 'Expected Date object. Received "hello".',
            path: [],
        },
    ]);
});
