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

export declare namespace SegmentsClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class SegmentsClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<SegmentsClient.Options>;

    constructor(options: SegmentsClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * Get the segments of a list. The response contains only metadata. It includes advanced segments and read-only segments that other Mailchimp tools made, for example Google Analytics segments and segments from the AI segment builder. The `read_only` property of each segment shows if you can update it.
     *
     * @param {Mailchimp.GetSegmentListRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.getSegmentList({
     *         listId: "list_id"
     *     })
     */
    public getSegmentList(
        request: Mailchimp.GetSegmentListRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.GetSegmentListResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getSegmentList(request, requestOptions));
    }

    private async __getSegmentList(
        request: Mailchimp.GetSegmentListRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.GetSegmentListResponse>> {
        const { fields, excludeFields, count, cursor, listId, sortField, sortDir } = request;
        const _queryParams: Record<string, unknown> = {
            fields,
            exclude_fields: excludeFields,
            count,
            cursor,
            list_id: listId,
            sort_field:
                sortField != null
                    ? serializers.GetSegmentListRequestSortField.jsonOrThrow(sortField, {
                          unrecognizedObjectKeys: "strip",
                          omitUndefined: true,
                      })
                    : undefined,
            sort_dir:
                sortDir != null
                    ? serializers.GetSegmentListRequestSortDir.jsonOrThrow(sortDir, {
                          unrecognizedObjectKeys: "strip",
                          omitUndefined: true,
                      })
                    : undefined,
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
                "3.0/segments",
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
                data: serializers.GetSegmentListResponse.parseOrThrow(_response.body, {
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/3.0/segments");
    }

    /**
     * Create an advanced segment from a segment definition. The account's plan must include advanced segmentation. If it does not, the API returns a 403 error.
     *
     * @param {Mailchimp.CreateSegmentRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.createSegment({
     *         definition: {
     *             conditions: [{
     *                     "field": "merge0",
     *                     "op": "contains",
     *                     "value": [
     *                         "yahoo.com"
     *                     ]
     *                 }],
     *             contacts: {
     *                 email: {
     *                     marketing: [{
     *                             sendable: true
     *                         }]
     *                 }
     *             },
     *             match: "all",
     *             schemaVersion: 2
     *         },
     *         listId: "a1b2c3d4e5",
     *         name: "Example Segment"
     *     })
     */
    public createSegment(
        request: Mailchimp.CreateSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.CreateSegmentResponse> {
        return core.HttpResponsePromise.fromPromise(this.__createSegment(request, requestOptions));
    }

    private async __createSegment(
        request: Mailchimp.CreateSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.CreateSegmentResponse>> {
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
                "3.0/segments",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(
                serializers.CreateSegmentRequest.jsonOrThrow(request, {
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
                data: serializers.CreateSegmentResponse.parseOrThrow(_response.body, {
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/3.0/segments");
    }

    /**
     * Get the metadata of a segment. If the segment is not read-only, the response also contains its definition. Read-only segments do not have a definition.
     *
     * @param {Mailchimp.GetSegmentRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.getSegment({
     *         segmentId: "segment_id"
     *     })
     */
    public getSegment(
        request: Mailchimp.GetSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.GetSegmentResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getSegment(request, requestOptions));
    }

    private async __getSegment(
        request: Mailchimp.GetSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.GetSegmentResponse>> {
        const { segmentId, fields, excludeFields } = request;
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}`,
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
                data: serializers.GetSegmentResponse.parseOrThrow(_response.body, {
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/3.0/segments/{segment_id}");
    }

    /**
     * Delete an advanced segment. You cannot delete a read-only segment.
     *
     * @param {Mailchimp.DeleteSegmentRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.deleteSegment({
     *         segmentId: "segment_id"
     *     })
     */
    public deleteSegment(
        request: Mailchimp.DeleteSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteSegment(request, requestOptions));
    }

    private async __deleteSegment(
        request: Mailchimp.DeleteSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { segmentId } = request;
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "DELETE", "/3.0/segments/{segment_id}");
    }

    /**
     * Update the name, the definition, or both of an advanced segment. You cannot update a read-only segment. The account's plan must include advanced segmentation. If it does not, the API returns a 403 error. You cannot change `list_id` or `read_only`. If a request includes one of them, the API returns a 400 error.
     *
     * @param {Mailchimp.UpdateSegmentRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.updateSegment({
     *         segmentId: "segment_id"
     *     })
     */
    public updateSegment(
        request: Mailchimp.UpdateSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.UpdateSegmentResponse> {
        return core.HttpResponsePromise.fromPromise(this.__updateSegment(request, requestOptions));
    }

    private async __updateSegment(
        request: Mailchimp.UpdateSegmentRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.UpdateSegmentResponse>> {
        const { segmentId, ..._body } = request;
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}`,
            ),
            method: "PATCH",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(
                serializers.UpdateSegmentRequest.jsonOrThrow(_body, {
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
                data: serializers.UpdateSegmentResponse.parseOrThrow(_response.body, {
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PATCH", "/3.0/segments/{segment_id}");
    }

    /**
     * Start a snapshot of the members of a segment. The API makes the snapshot in the background. Use Get Segment Snapshot to see its status. To snapshot an advanced segment, the account's plan must include advanced segmentation. If it does not, the API returns a 403 error. Other types of segment do not need advanced segmentation.
     *
     * @param {Mailchimp.CreateSegmentSnapshotRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.createSegmentSnapshot({
     *         segmentId: "segment_id"
     *     })
     */
    public createSegmentSnapshot(
        request: Mailchimp.CreateSegmentSnapshotRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.CreateSegmentSnapshotResponse> {
        return core.HttpResponsePromise.fromPromise(this.__createSegmentSnapshot(request, requestOptions));
    }

    private async __createSegmentSnapshot(
        request: Mailchimp.CreateSegmentSnapshotRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.CreateSegmentSnapshotResponse>> {
        const { segmentId } = request;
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}/snapshots`,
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
            return {
                data: serializers.CreateSegmentSnapshotResponse.parseOrThrow(_response.body, {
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
            "POST",
            "/3.0/segments/{segment_id}/snapshots",
        );
    }

    /**
     * Get the status of a segment snapshot.
     *
     * @param {Mailchimp.GetSegmentSnapshotRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.getSegmentSnapshot({
     *         segmentId: "segment_id",
     *         snapshotId: "snapshot_id"
     *     })
     */
    public getSegmentSnapshot(
        request: Mailchimp.GetSegmentSnapshotRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.GetSegmentSnapshotResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getSegmentSnapshot(request, requestOptions));
    }

    private async __getSegmentSnapshot(
        request: Mailchimp.GetSegmentSnapshotRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.GetSegmentSnapshotResponse>> {
        const { segmentId, snapshotId } = request;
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}/snapshots/${core.url.encodePathParam(snapshotId, errors.MailchimpError)}`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.GetSegmentSnapshotResponse.parseOrThrow(_response.body, {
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
            "/3.0/segments/{segment_id}/snapshots/{snapshot_id}",
        );
    }

    /**
     * Get the contact IDs of the members in a segment snapshot, one page at a time.
     *
     * @param {Mailchimp.GetSegmentSnapshotContactIdListRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.getSegmentSnapshotContactIdList({
     *         segmentId: "segment_id",
     *         snapshotId: "snapshot_id"
     *     })
     */
    public getSegmentSnapshotContactIdList(
        request: Mailchimp.GetSegmentSnapshotContactIdListRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.GetSegmentSnapshotContactIdListResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getSegmentSnapshotContactIdList(request, requestOptions));
    }

    private async __getSegmentSnapshotContactIdList(
        request: Mailchimp.GetSegmentSnapshotContactIdListRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.GetSegmentSnapshotContactIdListResponse>> {
        const { segmentId, snapshotId, fields, excludeFields, count, limit, cursor } = request;
        const _queryParams: Record<string, unknown> = {
            fields,
            exclude_fields: excludeFields,
            count,
            limit,
            cursor,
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}/snapshots/${core.url.encodePathParam(snapshotId, errors.MailchimpError)}/members`,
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
                data: serializers.GetSegmentSnapshotContactIdListResponse.parseOrThrow(_response.body, {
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
            "/3.0/segments/{segment_id}/snapshots/{snapshot_id}/members",
        );
    }

    /**
     * Get the current number of members in a segment. If there is no recent count, the API calculates a new count. The request waits until the count is complete.
     *
     * @param {Mailchimp.GetSegmentCountRequest} request
     * @param {SegmentsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailchimpError}
     * @throws {@link errors.MailchimpTimeoutError}
     *
     * @example
     *     await client.segments.getSegmentCount({
     *         segmentId: "segment_id"
     *     })
     */
    public getSegmentCount(
        request: Mailchimp.GetSegmentCountRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): core.HttpResponsePromise<Mailchimp.GetSegmentCountResponse> {
        return core.HttpResponsePromise.fromPromise(this.__getSegmentCount(request, requestOptions));
    }

    private async __getSegmentCount(
        request: Mailchimp.GetSegmentCountRequest,
        requestOptions?: SegmentsClient.RequestOptions,
    ): Promise<core.WithRawResponse<Mailchimp.GetSegmentCountResponse>> {
        const { segmentId } = request;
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
                `3.0/segments/${core.url.encodePathParam(segmentId, errors.MailchimpError)}/count`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return {
                data: serializers.GetSegmentCountResponse.parseOrThrow(_response.body, {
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
            "/3.0/segments/{segment_id}/count",
        );
    }
}
