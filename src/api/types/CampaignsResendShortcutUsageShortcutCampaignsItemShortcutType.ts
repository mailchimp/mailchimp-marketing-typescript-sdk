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

/** Which campaign resend shortcut was used. */
export const CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType = {
    NonOpeners: "non_openers",
    NewSubscribers: "new_subscribers",
    NonClickers: "non_clickers",
    NonPurchasers: "non_purchasers",
} as const;
export type CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType =
    (typeof CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType)[keyof typeof CampaignsResendShortcutUsageShortcutCampaignsItemShortcutType];
