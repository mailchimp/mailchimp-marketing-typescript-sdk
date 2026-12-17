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

describe("SegmentsClient", () => {
    test("getSegmentList", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            next_cursor: "next_cursor",
            segments: [
                {
                    created_at: "2025-01-15T10:30:00Z",
                    id: "0dbaba26-0003-8000-8000-000000000919",
                    list_id: "a1b2c3d4e5",
                    read_only: true,
                    name: "Example Segment",
                },
            ],
            total_items: 12,
        };

        server.mockEndpoint().get("/3.0/segments").respondWith().statusCode(200).jsonBody(rawResponseBody).build();

        const response = await client.segments.getSegmentList({
            listId: "list_id",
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
            nextCursor: "next_cursor",
            segments: [
                {
                    createdAt: new Date("2025-01-15T10:30:00.000Z"),
                    id: "0dbaba26-0003-8000-8000-000000000919",
                    listId: "a1b2c3d4e5",
                    readOnly: true,
                    name: "Example Segment",
                },
            ],
            totalItems: 12,
        });
    });

    test("createSegment", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = {
            definition: {
                conditions: [{ field: "merge0", op: "contains", value: ["yahoo.com"] }],
                contacts: { email: { marketing: [{ sendable: true }] } },
                match: "all",
                schema_version: 2,
            },
            list_id: "a1b2c3d4e5",
            name: "Example Segment",
        };
        const rawResponseBody = {
            created_at: "2025-01-15T10:30:00Z",
            definition: { key: "value" },
            id: "0dbaba26-0003-8000-8000-000000000919",
            list_id: "a1b2c3d4e5",
            read_only: true,
            name: "Example Segment",
        };

        server
            .mockEndpoint()
            .post("/3.0/segments")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.createSegment({
            definition: {
                conditions: [
                    {
                        field: "merge0",
                        op: "contains",
                        value: ["yahoo.com"],
                    },
                ],
                contacts: {
                    email: {
                        marketing: [
                            {
                                sendable: true,
                            },
                        ],
                    },
                },
                match: "all",
                schemaVersion: 2,
            },
            listId: "a1b2c3d4e5",
            name: "Example Segment",
        });
        expect(response).toEqual({
            createdAt: new Date("2025-01-15T10:30:00.000Z"),
            definition: {
                key: "value",
            },
            id: "0dbaba26-0003-8000-8000-000000000919",
            listId: "a1b2c3d4e5",
            readOnly: true,
            name: "Example Segment",
        });
    });

    test("getSegment", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            created_at: "2025-01-15T10:30:00Z",
            definition: { key: "value" },
            id: "0dbaba26-0003-8000-8000-000000000919",
            list_id: "a1b2c3d4e5",
            read_only: true,
            name: "Example Segment",
        };

        server
            .mockEndpoint()
            .get("/3.0/segments/segment_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.getSegment({
            segmentId: "segment_id",
        });
        expect(response).toEqual({
            createdAt: new Date("2025-01-15T10:30:00.000Z"),
            definition: {
                key: "value",
            },
            id: "0dbaba26-0003-8000-8000-000000000919",
            listId: "a1b2c3d4e5",
            readOnly: true,
            name: "Example Segment",
        });
    });

    test("deleteSegment", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        server.mockEndpoint().delete("/3.0/segments/segment_id").respondWith().statusCode(200).build();

        const response = await client.segments.deleteSegment({
            segmentId: "segment_id",
        });
        expect(response).toEqual(undefined);
    });

    test("updateSegment", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = {};
        const rawResponseBody = {
            created_at: "2025-01-15T10:30:00Z",
            definition: { key: "value" },
            id: "0dbaba26-0003-8000-8000-000000000919",
            list_id: "a1b2c3d4e5",
            read_only: true,
            name: "Example Segment",
        };

        server
            .mockEndpoint()
            .patch("/3.0/segments/segment_id")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.updateSegment({
            segmentId: "segment_id",
        });
        expect(response).toEqual({
            createdAt: new Date("2025-01-15T10:30:00.000Z"),
            definition: {
                key: "value",
            },
            id: "0dbaba26-0003-8000-8000-000000000919",
            listId: "a1b2c3d4e5",
            readOnly: true,
            name: "Example Segment",
        });
    });

    test("createSegmentSnapshot", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = { id: "b1b49562-5a44-4ebd-822c-5e215f66f679", status: "pending" };

        server
            .mockEndpoint()
            .post("/3.0/segments/segment_id/snapshots")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.createSegmentSnapshot({
            segmentId: "segment_id",
        });
        expect(response).toEqual({
            id: "b1b49562-5a44-4ebd-822c-5e215f66f679",
            status: "pending",
        });
    });

    test("getSegmentSnapshot", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = { id: "b1b49562-5a44-4ebd-822c-5e215f66f679", status: "pending" };

        server
            .mockEndpoint()
            .get("/3.0/segments/segment_id/snapshots/snapshot_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.getSegmentSnapshot({
            segmentId: "segment_id",
            snapshotId: "snapshot_id",
        });
        expect(response).toEqual({
            id: "b1b49562-5a44-4ebd-822c-5e215f66f679",
            status: "pending",
        });
    });

    test("getSegmentSnapshotContactIdList", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            members: [{ contact_id: "abc123def456" }],
            next_cursor: "next_cursor",
            total_items: 4213,
        };

        server
            .mockEndpoint()
            .get("/3.0/segments/segment_id/snapshots/snapshot_id/members")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.getSegmentSnapshotContactIdList({
            segmentId: "segment_id",
            snapshotId: "snapshot_id",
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
            members: [
                {
                    contactId: "abc123def456",
                },
            ],
            nextCursor: "next_cursor",
            totalItems: 4213,
        });
    });

    test("getSegmentCount", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = { count: 4213 };

        server
            .mockEndpoint()
            .get("/3.0/segments/segment_id/count")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.segments.getSegmentCount({
            segmentId: "segment_id",
        });
        expect(response).toEqual({
            count: 4213,
        });
    });
});
