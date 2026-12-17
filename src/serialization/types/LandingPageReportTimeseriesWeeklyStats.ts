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

import type * as Mailchimp from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { LandingPageReportTimeseriesWeeklyStatsClicksItem } from "./LandingPageReportTimeseriesWeeklyStatsClicksItem.js";
import { LandingPageReportTimeseriesWeeklyStatsUniqueVisitsItem } from "./LandingPageReportTimeseriesWeeklyStatsUniqueVisitsItem.js";
import { LandingPageReportTimeseriesWeeklyStatsVisitsItem } from "./LandingPageReportTimeseriesWeeklyStatsVisitsItem.js";

export const LandingPageReportTimeseriesWeeklyStats: core.serialization.ObjectSchema<
    serializers.LandingPageReportTimeseriesWeeklyStats.Raw,
    Mailchimp.LandingPageReportTimeseriesWeeklyStats
> = core.serialization.object({
    clicks: core.serialization.list(LandingPageReportTimeseriesWeeklyStatsClicksItem).optional(),
    uniqueVisits: core.serialization.property(
        "unique_visits",
        core.serialization.list(LandingPageReportTimeseriesWeeklyStatsUniqueVisitsItem).optional(),
    ),
    visits: core.serialization.list(LandingPageReportTimeseriesWeeklyStatsVisitsItem).optional(),
});

export declare namespace LandingPageReportTimeseriesWeeklyStats {
    export interface Raw {
        clicks?: LandingPageReportTimeseriesWeeklyStatsClicksItem.Raw[] | null;
        unique_visits?: LandingPageReportTimeseriesWeeklyStatsUniqueVisitsItem.Raw[] | null;
        visits?: LandingPageReportTimeseriesWeeklyStatsVisitsItem.Raw[] | null;
    }
}
