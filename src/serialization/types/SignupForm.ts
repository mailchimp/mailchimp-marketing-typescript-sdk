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
import { SignupFormContentsItem } from "./SignupFormContentsItem.js";
import { SignupFormHeader } from "./SignupFormHeader.js";
import { SignupFormLinksItem } from "./SignupFormLinksItem.js";
import { SignupFormStylesItem } from "./SignupFormStylesItem.js";

export const SignupForm: core.serialization.ObjectSchema<serializers.SignupForm.Raw, Mailchimp.SignupForm> =
    core.serialization.object({
        links: core.serialization.property("_links", core.serialization.list(SignupFormLinksItem).optional()),
        contents: core.serialization.list(SignupFormContentsItem).optional(),
        header: SignupFormHeader.optional(),
        listId: core.serialization.property("list_id", core.serialization.string().optional()),
        signupFormUrl: core.serialization.property("signup_form_url", core.serialization.string().optional()),
        styles: core.serialization.list(SignupFormStylesItem).optional(),
    });

export declare namespace SignupForm {
    export interface Raw {
        _links?: SignupFormLinksItem.Raw[] | null;
        contents?: SignupFormContentsItem.Raw[] | null;
        header?: SignupFormHeader.Raw | null;
        list_id?: string | null;
        signup_form_url?: string | null;
        styles?: SignupFormStylesItem.Raw[] | null;
    }
}
