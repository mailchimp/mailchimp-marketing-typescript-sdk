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

import type * as Mailchimp from "../index.js";

/**
 * Details about an individual conversation. Conversation tracking is a feature available to paid accounts that lets you view replies to your campaigns in your Mailchimp account.
 */
export interface Conversation {
    /** A list of link types and descriptions for the API schema documents. */
    links?: Mailchimp.ConversationLinksItem[];
    /** The unique identifier of the campaign for this conversation. */
    campaignId?: string;
    /** A label representing the email of the sender of this message. */
    fromEmail?: string;
    /** A label representing the sender of this message. */
    fromLabel?: string;
    /** A string that uniquely identifies this conversation. */
    id?: string;
    /** The most recent message in the conversation. */
    lastMessage?: Mailchimp.ConversationLastMessage;
    /** The unique identifier of the list for this conversation. */
    listId?: string;
    /** The total number of messages in this conversation. */
    messageCount?: number;
    /** The subject of the message. */
    subject?: string;
    /** The number of unread messages in this conversation. */
    unreadMessages?: number;
}
