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

export { getObjectUtils, object } from "./object.js";
export type {
    inferObjectWithoutOptionalPropertiesSchemaFromPropertySchemas,
    inferParsedObjectWithoutOptionalPropertiesFromPropertySchemas,
} from "./objectWithoutOptionalProperties.js";
export { objectWithoutOptionalProperties } from "./objectWithoutOptionalProperties.js";
export type { Property } from "./property.js";
export { isProperty, property } from "./property.js";
export type {
    BaseObjectSchema,
    inferObjectSchemaFromPropertySchemas,
    inferParsedObject,
    inferParsedObjectFromPropertySchemas,
    inferParsedPropertySchema,
    inferRawKey,
    inferRawObject,
    inferRawObjectFromPropertySchemas,
    inferRawPropertySchema,
    ObjectSchema,
    ObjectUtils,
    PropertySchemas,
} from "./types.js";
