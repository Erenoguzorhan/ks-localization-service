# Service Design Specification - Object Design for activeLanguage

**ks-localization-service** documentation

## Document Overview

This document outlines the object design for the `activeLanguage` model in our application. It includes details about the model's attributes, relationships, and any specific validation or business logic that applies.

## activeLanguage Data Object

### Object Overview

**Description:** List of available/enabled language codes with display label. For selection at registration/profile and BFF validation.

This object represents a core data structure within the service and acts as the blueprint for database interaction, API generation, and business logic enforcement.
It is defined using the `ObjectSettings` pattern, which governs its behavior, access control, caching strategy, and integration points with other systems such as Stripe and Redis.

### Core Configuration

- **Soft Delete:** Enabled — Determines whether records are marked inactive (`isActive = false`) instead of being physically deleted.
- **Public Access:** No — If enabled, anonymous users may access this object’s data depending on route-level rules.

### Properties Schema

| Property       | Type    | Required | Description                                                                        |
| -------------- | ------- | -------- | ---------------------------------------------------------------------------------- |
| `lang`         | String  | Yes      | Language code (e.g., &#39;en&#39;, &#39;tr&#39;). Must be unique in system.        |
| `displayLabel` | String  | Yes      | Human-readable label for the language (e.g., &#39;English&#39;, &#39;Türkçe&#39;). |
| `isDefault`    | Boolean | Yes      | Indicates if this is the default language for new users.                           |
| `enabled`      | Boolean | Yes      | If true, the language is available for users to select.                            |
| `note`         | String  | No       | Optional note about the language entry.                                            |

- Required properties are mandatory for creating objects and must be provided in the request body if no default value is set.

### Default Values

Default values are automatically assigned to properties when a new object is created, if no value is provided in the request body.
Since default values are applied on db level, they should be literal values, not expressions.If you want to use expressions, you can use transposed parameters in any crud route to set default values dynamically.

- **enabled**: true

### Constant Properties

`lang`

Constant properties are defined to be immutable after creation, meaning they cannot be updated or changed once set. They are typically used for properties that should remain constant throughout the object's lifecycle.
A property is set to be constant if the `Allow Update` option is set to `false`.

### Auto Update Properties

`displayLabel` `isDefault` `enabled` `note`

An update crud route created with the option `Auto Params` enabled will automatically update these properties with the provided values in the request body.
If you want to update any property in your own business logic not by user input, you can set the `Allow Auto Update` option to false.
These properties will be added to the update route's body parameters and can be updated by the user if any value is provided in the request body.

### Elastic Search Indexing

`lang` `displayLabel` `isDefault` `enabled`

Properties that are indexed in Elastic Search will be searchable via the Elastic Search API.
While all properties are stored in the elastic search index of the data object, only those marked for Elastic Search indexing will be available for search queries.

### Database Indexing

`lang`

Properties that are indexed in the database will be optimized for query performance, allowing for faster data retrieval.
Make a property indexed in the database if you want to use it frequently in query filters or sorting.

### Unique Properties

`lang`

Unique properties are enforced to have distinct values across all instances of the data object, preventing duplicate entries.
Note that a unique property is automatically indexed in the database so you will not need to set the `Indexed in DB` option.

### Cache Select Properties

`lang`

Cache select properties are used to collect data from Redis entity cache with a different key than the data object id.
This allows you to cache data that is not directly related to the data object id, but a frequently used filter.

### Filter Properties

`lang` `displayLabel` `isDefault` `enabled`

Filter properties are used to define parameters that can be used in query filters, allowing for dynamic data retrieval based on user input or predefined criteria.
These properties are automatically mapped as route parameters in the listing CRUD routes that have "Auto Params" enabled.

- **lang**: String has a filter named `lang`

- **displayLabel**: String has a filter named `displayLabel`

- **isDefault**: Boolean has a filter named `isDefault`

- **enabled**: Boolean has a filter named `enabled`
