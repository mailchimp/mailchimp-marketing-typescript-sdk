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

describe("ConnectedSitesClient", () => {
    test("list", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            sites: [
                {
                    _links: [{}],
                    created_at: "2015-07-15T19:28:00Z",
                    domain: "example.myshopify.com",
                    foreign_id: "a180c384d7db88b if created in-app, MC001 if created via API",
                    is_pixel_enabled: false,
                    list_id: "1a2df69511",
                    platform: "shopify, magento, bigcommerce, woocommerce",
                    site_script: {
                        fragment:
                            '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                        url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
                    },
                    store_id: "MC001",
                    updated_at: "2015-07-15T19:35:00Z",
                },
            ],
            total_items: 1,
        };

        server
            .mockEndpoint({ once: false })
            .get("/3.0/connected-sites")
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
            sites: [
                {
                    links: [{}],
                    createdAt: new Date("2015-07-15T19:28:00.000Z"),
                    domain: "example.myshopify.com",
                    foreignId: "a180c384d7db88b if created in-app, MC001 if created via API",
                    isPixelEnabled: false,
                    listId: "1a2df69511",
                    platform: "shopify, magento, bigcommerce, woocommerce",
                    siteScript: {
                        fragment:
                            '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                        url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
                    },
                    storeId: "MC001",
                    updatedAt: new Date("2015-07-15T19:35:00.000Z"),
                },
            ],
            totalItems: 1,
        };
        const page = await client.connectedSites.list();

        expect(expected.sites).toEqual(page.data);
        expect(page.hasNextPage()).toBe(true);
        const nextPage = await page.getNextPage();
        expect(expected.sites).toEqual(nextPage.data);
    });

    test("create", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = { domain: "example.com", foreign_id: "MC001" };
        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            created_at: "2015-07-15T19:28:00Z",
            domain: "example.myshopify.com",
            foreign_id: "a180c384d7db88b if created in-app, MC001 if created via API",
            is_pixel_enabled: false,
            list_id: "1a2df69511",
            platform: "shopify, magento, bigcommerce, woocommerce",
            site_script: {
                fragment:
                    '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
            },
            store_id: "MC001",
            updated_at: "2015-07-15T19:35:00Z",
        };

        server
            .mockEndpoint()
            .post("/3.0/connected-sites")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.connectedSites.create({
            domain: "example.com",
            foreignId: "MC001",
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
            createdAt: new Date("2015-07-15T19:28:00.000Z"),
            domain: "example.myshopify.com",
            foreignId: "a180c384d7db88b if created in-app, MC001 if created via API",
            isPixelEnabled: false,
            listId: "1a2df69511",
            platform: "shopify, magento, bigcommerce, woocommerce",
            siteScript: {
                fragment:
                    '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
            },
            storeId: "MC001",
            updatedAt: new Date("2015-07-15T19:35:00.000Z"),
        });
    });

    test("get", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            created_at: "2015-07-15T19:28:00Z",
            domain: "example.myshopify.com",
            foreign_id: "a180c384d7db88b if created in-app, MC001 if created via API",
            is_pixel_enabled: false,
            list_id: "1a2df69511",
            platform: "shopify, magento, bigcommerce, woocommerce",
            site_script: {
                fragment:
                    '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
            },
            store_id: "MC001",
            updated_at: "2015-07-15T19:35:00Z",
        };

        server
            .mockEndpoint()
            .get("/3.0/connected-sites/connected_site_id")
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.connectedSites.get({
            connectedSiteId: "connected_site_id",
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
            createdAt: new Date("2015-07-15T19:28:00.000Z"),
            domain: "example.myshopify.com",
            foreignId: "a180c384d7db88b if created in-app, MC001 if created via API",
            isPixelEnabled: false,
            listId: "1a2df69511",
            platform: "shopify, magento, bigcommerce, woocommerce",
            siteScript: {
                fragment:
                    '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
            },
            storeId: "MC001",
            updatedAt: new Date("2015-07-15T19:35:00.000Z"),
        });
    });

    test("delete", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        server.mockEndpoint().delete("/3.0/connected-sites/connected_site_id").respondWith().statusCode(200).build();

        const response = await client.connectedSites.delete({
            connectedSiteId: "connected_site_id",
        });
        expect(response).toEqual(undefined);
    });

    test("patchConnectedSitesId", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });
        const rawRequestBody = { list_id: "1a2df69511" };
        const rawResponseBody = {
            _links: [{ href: "href", method: "GET", rel: "rel", schema: "schema", targetSchema: "targetSchema" }],
            created_at: "2015-07-15T19:28:00Z",
            domain: "example.myshopify.com",
            foreign_id: "a180c384d7db88b if created in-app, MC001 if created via API",
            is_pixel_enabled: false,
            list_id: "1a2df69511",
            platform: "shopify, magento, bigcommerce, woocommerce",
            site_script: {
                fragment:
                    '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
            },
            store_id: "MC001",
            updated_at: "2015-07-15T19:35:00Z",
        };

        server
            .mockEndpoint()
            .patch("/3.0/connected-sites/connected_site_id")
            .jsonBody(rawRequestBody)
            .respondWith()
            .statusCode(200)
            .jsonBody(rawResponseBody)
            .build();

        const response = await client.connectedSites.patchConnectedSitesId({
            connectedSiteId: "connected_site_id",
            listId: "1a2df69511",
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
            createdAt: new Date("2015-07-15T19:28:00.000Z"),
            domain: "example.myshopify.com",
            foreignId: "a180c384d7db88b if created in-app, MC001 if created via API",
            isPixelEnabled: false,
            listId: "1a2df69511",
            platform: "shopify, magento, bigcommerce, woocommerce",
            siteScript: {
                fragment:
                    '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js");</script>',
                url: "https://chimpstatic.com/mcjs-connected/js/users/{user-hash}/{site-hash}.js",
            },
            storeId: "MC001",
            updatedAt: new Date("2015-07-15T19:35:00.000Z"),
        });
    });

    test("create-action-verify-script-installation", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        server
            .mockEndpoint()
            .post("/3.0/connected-sites/connected_site_id/actions/verify-script-installation")
            .respondWith()
            .statusCode(200)
            .build();

        const response = await client.connectedSites.createActionVerifyScriptInstallation({
            connectedSiteId: "connected_site_id",
        });
        expect(response).toEqual(undefined);
    });

    test("postConnectedSitesIdActionsEnablePixel", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        server
            .mockEndpoint()
            .post("/3.0/connected-sites/connected_site_id/actions/enable-pixel")
            .respondWith()
            .statusCode(200)
            .build();

        const response = await client.connectedSites.postConnectedSitesIdActionsEnablePixel({
            connectedSiteId: "connected_site_id",
        });
        expect(response).toEqual(undefined);
    });

    test("postConnectedSitesIdActionsDisablePixel", async () => {
        const server = mockServerPool.createServer();
        const client = new MailchimpClient({ maxRetries: 0, token: "test", environment: server.baseUrl });

        server
            .mockEndpoint()
            .post("/3.0/connected-sites/connected_site_id/actions/disable-pixel")
            .respondWith()
            .statusCode(200)
            .build();

        const response = await client.connectedSites.postConnectedSitesIdActionsDisablePixel({
            connectedSiteId: "connected_site_id",
        });
        expect(response).toEqual(undefined);
    });
});
