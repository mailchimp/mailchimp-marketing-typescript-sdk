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

/**
 * Settings for the campaign including the email subject, from name, and from email address.
 */
export interface UpdateEmailAutomationsRequestSettings {
    /** The 'from' name for the Automation (not an email address). */
    fromName?: string;
    /** The preview text for the campaign. */
    previewText?: string;
    /** The reply-to email address for the Automation. */
    replyTo?: string;
    /** The subject line for the campaign. */
    subjectLine?: string;
    /** The title of the Automation. */
    title?: string;
}
