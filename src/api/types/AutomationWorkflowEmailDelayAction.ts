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

/** The action that triggers the delay of an Automation email. */
export const AutomationWorkflowEmailDelayAction = {
    PreviousCampaignSent: "previous_campaign_sent",
    PreviousCampaignOpened: "previous_campaign_opened",
    PreviousCampaignNotOpened: "previous_campaign_not_opened",
    PreviousCampaignClickedAny: "previous_campaign_clicked_any",
    PreviousCampaignNotClickedAny: "previous_campaign_not_clicked_any",
    PreviousCampaignSpecificClicked: "previous_campaign_specific_clicked",
    EcommBoughtAny: "ecomm_bought_any",
    EcommBoughtProduct: "ecomm_bought_product",
    EcommBoughtCategory: "ecomm_bought_category",
    EcommNotBoughtAny: "ecomm_not_bought_any",
    EcommAbandonedCart: "ecomm_abandoned_cart",
    CampaignSent: "campaign_sent",
    OpenedEmail: "opened_email",
    NotOpenedEmail: "not_opened_email",
    ClickedEmail: "clicked_email",
    NotClickedEmail: "not_clicked_email",
    CampaignSpecificClicked: "campaign_specific_clicked",
    Manual: "manual",
    Signup: "signup",
    MergeChanged: "merge_changed",
    GroupAdd: "group_add",
    GroupRemove: "group_remove",
    MandrillSent: "mandrill_sent",
    MandrillOpened: "mandrill_opened",
    MandrillClicked: "mandrill_clicked",
    MandrillAny: "mandrill_any",
    Api: "api",
    Goal: "goal",
    Annual: "annual",
    Birthday: "birthday",
    Date: "date",
    DateAdded: "date_added",
    TagAdd: "tag_add",
} as const;
export type AutomationWorkflowEmailDelayAction =
    (typeof AutomationWorkflowEmailDelayAction)[keyof typeof AutomationWorkflowEmailDelayAction];
