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

/** The combination that performs the best. This may be determined automatically by click rate, open rate, or total revenue -- or you may choose manually based on the reporting data you find the most valuable. For Multivariate Campaigns testing send_time, winner_criteria is ignored. For Multivariate Campaigns with 'manual' as the winner_criteria, the winner must be chosen in the Mailchimp web application. */
export const CreateCampaignsRequestVariateSettingsWinnerCriteria = {
    Opens: "opens",
    Clicks: "clicks",
    Manual: "manual",
    TotalRevenue: "total_revenue",
} as const;
export type CreateCampaignsRequestVariateSettingsWinnerCriteria =
    (typeof CreateCampaignsRequestVariateSettingsWinnerCriteria)[keyof typeof CreateCampaignsRequestVariateSettingsWinnerCriteria];
