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

describe("SearchCampaignsClient", () => {
    test("list", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            results: [
                {
                    campaign: {
                        recipients: {
                            segment_opts: {
                                conditions: [{ condition_type: "Aim", value: "any" }],
                                prebuilt_segment_id: "subscribers-female",
                            },
                        },
                    },
                    snippet: "snippet",
                },
            ],
            total_items: 1,
        };

        server
            .mockEndpoint()
            .get("/3.0/search-campaigns")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.searchCampaigns.list({
            query: "query",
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
            results: [
                {
                    campaign: {
                        recipients: {
                            segmentOpts: {
                                conditions: [
                                    {
                                        conditionType: "Aim",
                                        value: "any",
                                    },
                                ],
                                prebuiltSegmentId: "subscribers-female",
                            },
                        },
                    },
                    snippet: "snippet",
                },
            ],
            totalItems: 1,
        });
    });
});
