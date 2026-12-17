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

import { BasicAuth } from "../../../src/core/auth/BasicAuth";

describe("BasicAuth", () => {
    interface ToHeaderTestCase {
        description: string;
        input: { username?: string; password?: string };
        expected: string | undefined;
    }

    interface FromHeaderTestCase {
        description: string;
        input: string;
        expected: { username: string; password: string };
    }

    interface ErrorTestCase {
        description: string;
        input: string;
        expectedError: string;
    }

    describe("toAuthorizationHeader", () => {
        const toHeaderTests: ToHeaderTestCase[] = [
            {
                description: "correctly converts to header with both username and password",
                input: { username: "username", password: "password" },
                expected: "Basic dXNlcm5hbWU6cGFzc3dvcmQ=",
            },
            {
                description: "encodes username only with trailing colon",
                input: { username: "username" },
                expected: "Basic dXNlcm5hbWU6",
            },
            {
                description: "encodes password only with leading colon",
                input: { password: "password" },
                expected: "Basic OnBhc3N3b3Jk",
            },
            {
                description: "returns undefined when neither provided",
                input: {},
                expected: undefined,
            },
            {
                description: "returns undefined when both are empty strings",
                input: { username: "", password: "" },
                expected: undefined,
            },
        ];

        toHeaderTests.forEach(({ description, input, expected }) => {
            it(description, () => {
                expect(BasicAuth.toAuthorizationHeader(input)).toBe(expected);
            });
        });
    });

    describe("fromAuthorizationHeader", () => {
        const fromHeaderTests: FromHeaderTestCase[] = [
            {
                description: "correctly parses header",
                input: "Basic dXNlcm5hbWU6cGFzc3dvcmQ=",
                expected: { username: "username", password: "password" },
            },
            {
                description: "handles password with colons",
                input: "Basic dXNlcjpwYXNzOndvcmQ=",
                expected: { username: "user", password: "pass:word" },
            },
            {
                description: "handles empty username and password (just colon)",
                input: "Basic Og==",
                expected: { username: "", password: "" },
            },
            {
                description: "handles empty username",
                input: "Basic OnBhc3N3b3Jk",
                expected: { username: "", password: "password" },
            },
            {
                description: "handles empty password",
                input: "Basic dXNlcm5hbWU6",
                expected: { username: "username", password: "" },
            },
        ];

        fromHeaderTests.forEach(({ description, input, expected }) => {
            it(description, () => {
                expect(BasicAuth.fromAuthorizationHeader(input)).toEqual(expected);
            });
        });

        const errorTests: ErrorTestCase[] = [
            {
                description: "throws error for completely empty credentials",
                input: "Basic ",
                expectedError: "Invalid basic auth",
            },
            {
                description: "throws error for credentials without colon",
                input: "Basic dXNlcm5hbWU=",
                expectedError: "Invalid basic auth",
            },
            {
                description: "throws error when the Basic scheme prefix is absent",
                input: "YTpi",
                expectedError: "Invalid basic auth",
            },
        ];

        errorTests.forEach(({ description, input, expectedError }) => {
            it(description, () => {
                expect(() => BasicAuth.fromAuthorizationHeader(input)).toThrow(expectedError);
            });
        });
    });
});
