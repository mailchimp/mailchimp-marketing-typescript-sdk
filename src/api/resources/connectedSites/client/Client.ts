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

import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import * as environments from "../../../../environments.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as serializers from "../../../../serialization/index.js";
import type * as Mailchimp from "../../../index.js";

export declare namespace ConnectedSitesClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Sites connected to the account for tracking and ecommerce.
 */
export class ConnectedSitesClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<ConnectedSitesClient.Options>;

    constructor(options: ConnectedSitesClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * Get all connected sites in an account.
     *
     * @param {Mailchimp.ListConnectedSitesRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.list()
     */
    public async list(
        request: Mailchimp.ListConnectedSitesRequest = {},
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.Page<Mailchimp.ConnectedSite, Mailchimp.ListConnectedSitesResponse>> {
        const list = core.HttpResponsePromise.interceptFunction(
            async (
                request: Mailchimp.ListConnectedSitesRequest,
            ): Promise<core.WithRawResponse<Mailchimp.ListConnectedSitesResponse>> => {
                const { fields, excludeFields, count, offset } = request;
                const _queryParams: Record<string, unknown> = {
                    fields,
                    exclude_fields: excludeFields,
                    count,
                    offset,
                };
                const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
                const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
                    _authRequest.headers,
                    this._options?.headers,
                    requestOptions?.headers,
                );
                const _response = await (this._options.fetcher ?? core.fetcher)({
                    url: core.url.join(
                        (await core.Supplier.get(this._options.baseUrl)) ??
                            (await core.Supplier.get(this._options.environment)) ??
                            environments.MailchimpEnvironment.Default,
                        "3.0/connected-sites",
                    ),
                    method: "GET",
                    headers: _headers,
                    queryString: core.url
                        .queryBuilder()
                        .addMany(_queryParams)
                        .add("fields", _queryParams.fields, { style: "comma" })
                        .add("exclude_fields", _queryParams.exclude_fields, { style: "comma" })
                        .mergeAdditional(requestOptions?.queryParams)
                        .build(),
                    timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
                    maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
                    abortSignal: requestOptions?.abortSignal,
                    fetchFn: this._options?.fetch,
                    logging: this._options.logging,
                });
                if (_response.ok) {
                    return {
                        data: serializers.ListConnectedSitesResponse.parseOrThrow(_response.body, {
                            unrecognizedObjectKeys: "passthrough",
                            allowUnrecognizedUnionMembers: true,
                            allowUnrecognizedEnumValues: true,
                            skipValidation: true,
                            breadcrumbsPrefix: ["response"],
                        }),
                        rawResponse: _response.rawResponse,
                    };
                }
                if (_response.error.reason === "status-code") {
                    throw new errors.MailchimpError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
                }
                return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/3.0/connected-sites");
            },
        );
        let _offset = request?.offset != null ? request?.offset : 0;
        const dataWithRawResponse = await list(request).withRawResponse();
        return new core.Page<Mailchimp.ConnectedSite, Mailchimp.ListConnectedSitesResponse>({
            response: dataWithRawResponse.data,
            rawResponse: dataWithRawResponse.rawResponse,
            hasNextPage: (response) => (response?.sites ?? []).length > 0,
            getItems: (response) => response?.sites ?? [],
            loadPage: (_response) => {
                const _nextOffset = _offset + 1;
                return core.HttpResponsePromise.fromPromise(
                    list(core.setObjectProperty(request, "offset", _nextOffset))
                        .withRawResponse()
                        .then((_pageResponse) => {
                            _offset = _nextOffset;
                            return _pageResponse;
                        }),
                );
            },
        });
    }

    /**
     * Create a new Mailchimp connected site.
     *
     * @param {Mailchimp.CreateConnectedSitesRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.create({
     *         domain: "example.com",
     *         foreignId: "MC001"
     *     })
     */
    public create(
        request: Mailchimp.CreateConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.ConnectedSite> {
        return core.HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
    }

    private async __create(
        request: Mailchimp.CreateConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.ConnectedSite>> {
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                "3.0/connected-sites",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(
                serializers.CreateConnectedSitesRequest.jsonOrThrow(request, {
                    unrecognizedObjectKeys: "strip",
                    omitUndefined: true,
                }),
                requestOptions?.additionalBodyParameters,
            ),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ConnectedSite.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/3.0/connected-sites");
    }

    /**
     * Get information about a specific connected site.
     *
     * @param {Mailchimp.GetConnectedSitesRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.get({
     *         connectedSiteId: "connected_site_id"
     *     })
     */
    public get(
        request: Mailchimp.GetConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.ConnectedSite> {
        return core.HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
    }

    private async __get(
        request: Mailchimp.GetConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.ConnectedSite>> {
        const { connectedSiteId, fields, excludeFields } = request;
        const _queryParams: Record<string, unknown> = {
            fields,
            exclude_fields: excludeFields,
        };
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                `3.0/connected-sites/${core.url.encodePathParam(connectedSiteId, errors.MailchimpError)}`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url
                .queryBuilder()
                .addMany(_queryParams)
                .add("fields", _queryParams.fields, { style: "comma" })
                .add("exclude_fields", _queryParams.exclude_fields, { style: "comma" })
                .mergeAdditional(requestOptions?.queryParams)
                .build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ConnectedSite.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "GET",
            "/3.0/connected-sites/{connected_site_id}",
        );
    }

    /**
     * Remove a connected site from your Mailchimp account.
     *
     * @param {Mailchimp.DeleteConnectedSitesRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.delete({
     *         connectedSiteId: "connected_site_id"
     *     })
     */
    public delete(
        request: Mailchimp.DeleteConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__delete(request, requestOptions));
    }

    private async __delete(
        request: Mailchimp.DeleteConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { connectedSiteId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                `3.0/connected-sites/${core.url.encodePathParam(connectedSiteId, errors.MailchimpError)}`,
            ),
            method: "DELETE",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "DELETE",
            "/3.0/connected-sites/{connected_site_id}",
        );
    }

    /**
     * Update a connected site. Only `list_id` can be updated. If the Mailchimp tracking pixel is enabled, its settings are refreshed to use the new list. If that refresh fails, the `list_id` change is kept and an error is returned; retrying the request is safe.
     *
     * @param {Mailchimp.PatchConnectedSitesIdRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.patchConnectedSitesId({
     *         connectedSiteId: "connected_site_id",
     *         listId: "1a2df69511"
     *     })
     */
    public patchConnectedSitesId(
        request: Mailchimp.PatchConnectedSitesIdRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.ConnectedSite> {
        return core.HttpResponsePromise.fromPromise(this.__patchConnectedSitesId(request, requestOptions));
    }

    private async __patchConnectedSitesId(
        request: Mailchimp.PatchConnectedSitesIdRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.ConnectedSite>> {
        const { connectedSiteId, ..._body } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                `3.0/connected-sites/${core.url.encodePathParam(connectedSiteId, errors.MailchimpError)}`,
            ),
            method: "PATCH",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(
                serializers.PatchConnectedSitesIdRequest.jsonOrThrow(_body, {
                    unrecognizedObjectKeys: "strip",
                    omitUndefined: true,
                }),
                requestOptions?.additionalBodyParameters,
            ),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.ConnectedSite.parseOrThrow(_response.body, {
                    unrecognizedObjectKeys: "passthrough",
                    allowUnrecognizedUnionMembers: true,
                    allowUnrecognizedEnumValues: true,
                    skipValidation: true,
                    breadcrumbsPrefix: ["response"],
                }),
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "PATCH",
            "/3.0/connected-sites/{connected_site_id}",
        );
    }

    /**
     * Verify that the connected sites script has been installed, either via the script URL or fragment.
     *
     * @param {Mailchimp.CreateActionVerifyScriptInstallationConnectedSitesRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.createActionVerifyScriptInstallation({
     *         connectedSiteId: "connected_site_id"
     *     })
     */
    public createActionVerifyScriptInstallation(
        request: Mailchimp.CreateActionVerifyScriptInstallationConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(
            this.__createActionVerifyScriptInstallation(request, requestOptions),
        );
    }

    private async __createActionVerifyScriptInstallation(
        request: Mailchimp.CreateActionVerifyScriptInstallationConnectedSitesRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { connectedSiteId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                `3.0/connected-sites/${core.url.encodePathParam(connectedSiteId, errors.MailchimpError)}/actions/verify-script-installation`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/3.0/connected-sites/{connected_site_id}/actions/verify-script-installation",
        );
    }

    /**
     * Enable the Mailchimp tracking pixel for a connected site. The connected site should have an associated list (`list_id`, set when creating or updating the connected site); enabling may fail with a 400 error if no list is associated.
     *
     * @param {Mailchimp.PostConnectedSitesIdActionsEnablePixelRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.postConnectedSitesIdActionsEnablePixel({
     *         connectedSiteId: "connected_site_id"
     *     })
     */
    public postConnectedSitesIdActionsEnablePixel(
        request: Mailchimp.PostConnectedSitesIdActionsEnablePixelRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(
            this.__postConnectedSitesIdActionsEnablePixel(request, requestOptions),
        );
    }

    private async __postConnectedSitesIdActionsEnablePixel(
        request: Mailchimp.PostConnectedSitesIdActionsEnablePixelRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { connectedSiteId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                `3.0/connected-sites/${core.url.encodePathParam(connectedSiteId, errors.MailchimpError)}/actions/enable-pixel`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/3.0/connected-sites/{connected_site_id}/actions/enable-pixel",
        );
    }

    /**
     * Disable the Mailchimp tracking pixel for a connected site.
     *
     * @param {Mailchimp.PostConnectedSitesIdActionsDisablePixelRequest} request
     * @param {ConnectedSitesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.connectedSites.postConnectedSitesIdActionsDisablePixel({
     *         connectedSiteId: "connected_site_id"
     *     })
     */
    public postConnectedSitesIdActionsDisablePixel(
        request: Mailchimp.PostConnectedSitesIdActionsDisablePixelRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(
            this.__postConnectedSitesIdActionsDisablePixel(request, requestOptions),
        );
    }

    private async __postConnectedSitesIdActionsDisablePixel(
        request: Mailchimp.PostConnectedSitesIdActionsDisablePixelRequest,
        requestOptions?: ConnectedSitesClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { connectedSiteId } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await (this._options.fetcher ?? core.fetcher)({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)) ??
                    environments.MailchimpEnvironment.Default,
                `3.0/connected-sites/${core.url.encodePathParam(connectedSiteId, errors.MailchimpError)}/actions/disable-pixel`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailchimpError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/3.0/connected-sites/{connected_site_id}/actions/disable-pixel",
        );
    }
}
