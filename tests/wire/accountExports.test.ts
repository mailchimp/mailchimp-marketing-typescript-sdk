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

import { MailchimpClient } from "../../src/Client";
import { mockServerPool } from "../mock-server/MockServerPool";

describe("AccountExportsClient", () => {
    test("list", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            exports: [
                {
                    _links: [{}],
                    download_url: "download_url",
                    export_id: 1,
                    finished: "2024-01-15T09:30:00Z",
                    size_in_bytes: 1,
                    started: "2024-01-15T09:30:00Z",
                },
            ],
            total_items: 1,
        };

        server
            .mockEndpoint({ once: false })
            .get("/3.0/account-exports")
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
            exports: [
                {
                    links: [{}],
                    downloadUrl: "download_url",
                    exportId: 1,
                    finished: new Date("2024-01-15T09:30:00.000Z"),
                    sizeInBytes: 1,
                    started: new Date("2024-01-15T09:30:00.000Z"),
                },
            ],
            totalItems: 1,
        };
        const page = await client.accountExports.list();

        expect(expected.exports).toEqual(page.data);
        expect(page.hasNextPage()).toBe(true);
        const nextPage = await page.getNextPage();
        expect(expected.exports).toEqual(nextPage.data);
    });

    test("create", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = { include_stages: ["audiences", "gallery_files"] };
        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            download_url: "download_url",
            export_id: 1,
            finished: "2024-01-15T09:30:00Z",
            size_in_bytes: 1,
            started: "2024-01-15T09:30:00Z",
        };

        server
            .mockEndpoint()
            .post("/3.0/account-exports")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.accountExports.create({
            includeStages: ["audiences", "gallery_files"],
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
            downloadUrl: "download_url",
            exportId: 1,
            finished: new Date("2024-01-15T09:30:00.000Z"),
            sizeInBytes: 1,
            started: new Date("2024-01-15T09:30:00.000Z"),
        });
    });

    test("get", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            download_url: "download_url",
            export_id: 1,
            finished: "2024-01-15T09:30:00Z",
            size_in_bytes: 1,
            started: "2024-01-15T09:30:00Z",
        };

        server
            .mockEndpoint()
            .get("/3.0/account-exports/export_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.accountExports.get({
            exportId: "export_id",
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
            downloadUrl: "download_url",
            exportId: 1,
            finished: new Date("2024-01-15T09:30:00.000Z"),
            sizeInBytes: 1,
            started: new Date("2024-01-15T09:30:00.000Z"),
        });
    });
});
