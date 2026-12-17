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

//  This file was auto-generated from our API Definition.

import * as Mailchimp from "../../src/api/index";
import { MailchimpClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("BatchesClient", () => {
    test("list", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            batches: [
                {
                    _links: [{}],
                    completed_at: "",
                    errored_operations: 1,
                    finished_operations: 1,
                    id: "id",
                    response_body_url: "response_body_url",
                    status: "pending",
                    submitted_at: "2024-01-15T09:30:00Z",
                    total_operations: 1,
                },
            ],
            total_items: 1,
        };

        server
            .mockEndpoint({ once: false })
            .get("/3.0/batches")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const expected = {
            links: [
                {
                    href: "href",
                    method: "GET",
                    rel: "rel",
                    schema: "schema",
                    targetSchema: "targetSchema",
                },
            ],
            batches: [
                {
                    links: [{}],
                    completedAt: "",
                    erroredOperations: 1,
                    finishedOperations: 1,
                    id: "id",
                    responseBodyUrl: "response_body_url",
                    status: "pending",
                    submittedAt: new Date("2024-01-15T09:30:00.000Z"),
                    totalOperations: 1,
                },
            ],
            totalItems: 1,
        };
        const page = await client.batches.list();

        expect(expected.batches).toEqual(page.data);
        expect(page.hasNextPage()).toBe(true);
        const nextPage = await page.getNextPage();
        expect(expected.batches).toEqual(nextPage.data);
    });

    test("create (1)", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = { operations: [{ method: "GET", path: "/lists" }] };
        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            completed_at: "",
            errored_operations: 1,
            finished_operations: 1,
            id: "id",
            response_body_url: "response_body_url",
            status: "pending",
            submitted_at: "2024-01-15T09:30:00Z",
            total_operations: 1,
        };

        server
            .mockEndpoint()
            .post("/3.0/batches")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.batches.create({
            operations: [
                {
                    method: "GET",
                    path: "/lists",
                },
            ],
        });
        expect(response).toEqual({
            links: [
                {
                    href: "href",
                    method: "GET",
                    rel: "rel",
                    schema: "schema",
                    targetSchema: "targetSchema",
                },
            ],
            completedAt: "",
            erroredOperations: 1,
            finishedOperations: 1,
            id: "id",
            responseBodyUrl: "response_body_url",
            status: "pending",
            submittedAt: new Date("2024-01-15T09:30:00.000Z"),
            totalOperations: 1,
        });
    });

    test("create (2)", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = {
            operations: [
                { method: "GET", path: "path" },
                { method: "GET", path: "path" },
            ],
        };
        const rawResponseBody = { detail: "detail", instance: "instance", status: 1, title: "title", type: "type" };

        server
            .mockEndpoint()
            .post("/3.0/batches")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(413)
            .jsonBody(rawResponseBody)
            .build();

        await expect(async () => {
            return await client.batches.create({
                operations: [
                    {
                        method: "GET",
                        path: "path",
                    },
                    {
                        method: "GET",
                        path: "path",
                    },
                ],
            });
        }).rejects.toThrow(Mailchimp.ContentTooLargeError);
    });

    test("get", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            completed_at: "",
            errored_operations: 1,
            finished_operations: 1,
            id: "id",
            response_body_url: "response_body_url",
            status: "pending",
            submitted_at: "2024-01-15T09:30:00Z",
            total_operations: 1,
        };

        server
            .mockEndpoint()
            .get("/3.0/batches/batch_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.batches.get({
            batchId: "batch_id",
        });
        expect(response).toEqual({
            links: [
                {
                    href: "href",
                    method: "GET",
                    rel: "rel",
                    schema: "schema",
                    targetSchema: "targetSchema",
                },
            ],
            completedAt: "",
            erroredOperations: 1,
            finishedOperations: 1,
            id: "id",
            responseBodyUrl: "response_body_url",
            status: "pending",
            submittedAt: new Date("2024-01-15T09:30:00.000Z"),
            totalOperations: 1,
        });
    });

    test("delete", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        server.mockEndpoint().delete("/3.0/batches/batch_id").respondWith().statusCode(200).build();

        const response = await client.batches.delete({
            batchId: "batch_id",
        });
        expect(response).toEqual(undefined);
    });
});
