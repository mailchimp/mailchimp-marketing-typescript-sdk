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

export const ListMemberActivityFeedListsRequestActivityFiltersItem = {
    Bounce: "bounce",
    Click: "click",
    Conversation: "conversation",
    EcommerceSignup: "ecommerce_signup",
    Event: "event",
    WebEngagement: "web_engagement",
    GenericSignup: "generic_signup",
    LandingPageSignup: "landing_page_signup",
    MarketingPermission: "marketing_permission",
    Note: "note",
    Open: "open",
    Order: "order",
    PostcardSent: "postcard_sent",
    Sent: "sent",
    Signup: "signup",
    SquatterSignup: "squatter_signup",
    Unsub: "unsub",
    WebsiteSignup: "website_signup",
    SurveyResponse: "survey_response",
    SmsBulkSent: "sms_bulk_sent",
    InboxThread: "inbox_thread",
    QboPaymentLink: "qbo_payment_link",
    VideoCallTranscripts: "video_call_transcripts",
    WhatsappBulkSent: "whatsapp_bulk_sent",
    WhatsappDelivered: "whatsapp_delivered",
} as const;
export type ListMemberActivityFeedListsRequestActivityFiltersItem =
    (typeof ListMemberActivityFeedListsRequestActivityFiltersItem)[keyof typeof ListMemberActivityFeedListsRequestActivityFiltersItem];
