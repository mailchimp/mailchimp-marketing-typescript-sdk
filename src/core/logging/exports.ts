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

import * as logger from "./logger.js";

export namespace logging {
    /**
     * Configuration for logger instances.
     */
    export type LogConfig = logger.LogConfig;
    export type LogLevel = logger.LogLevel;
    export const LogLevel: typeof logger.LogLevel = logger.LogLevel;
    export type ILogger = logger.ILogger;
    /**
     * Console logger implementation that outputs to the console.
     */
    export type ConsoleLogger = logger.ConsoleLogger;
    /**
     * Console logger implementation that outputs to the console.
     */
    export const ConsoleLogger: typeof logger.ConsoleLogger = logger.ConsoleLogger;
}
