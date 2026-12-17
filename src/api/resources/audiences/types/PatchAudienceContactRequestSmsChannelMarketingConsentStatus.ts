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

/** The contact's SMS marketing consent status. Use `confirmed` for double opt-in audiences, `consented` for single opt-in audiences. `denied` is accepted on PATCH/PUT only (not POST) and drives an API-initiated unsubscribe; it cannot be used when creating a new contact. */
export const PatchAudienceContactRequestSmsChannelMarketingConsentStatus = {
    Consented: "consented",
    Confirmed: "confirmed",
    Denied: "denied",
    Unknown: "unknown",
} as const;
export type PatchAudienceContactRequestSmsChannelMarketingConsentStatus =
    (typeof PatchAudienceContactRequestSmsChannelMarketingConsentStatus)[keyof typeof PatchAudienceContactRequestSmsChannelMarketingConsentStatus];
