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
 * The settings for the Automation workflow.
 */
export interface AutomationWorkflowSettings {
    /** Whether Mailchimp [authenticated](https://mailchimp.com/help/about-email-authentication/) the Automation. Defaults to `true`. */
    authenticate?: boolean;
    /** Whether to automatically append Mailchimp's [default footer](https://mailchimp.com/help/about-campaign-footers/) to the Automation. */
    autoFooter?: boolean;
    /** The 'from' name for the Automation (not an email address). */
    fromName?: string;
    /** Whether to automatically inline the CSS included with the Automation content. */
    inlineCss?: boolean;
    /** The reply-to email address for the Automation. */
    replyTo?: string;
    /** The title of the Automation. */
    title?: string;
    /** The Automation's custom 'To' name, typically the first name [audience field](https://mailchimp.com/help/getting-started-with-merge-tags/). */
    toName?: string;
    /** Whether to use Mailchimp Conversation feature to manage replies */
    useConversation?: boolean;
}
