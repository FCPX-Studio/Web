# Database structure

PostgreSQL, mapped with SQLAlchemy ([app/db/models/](app/db/models/)).
Tables are created at startup by `Base.metadata.create_all` (missing tables only, existing tables are never altered).

All dates are `TIMESTAMP WITH TIME ZONE`. Generated IDs are prefixed UUIDs (`<prefix>_<uuid4 hex>`).

---

## Diagram

```
                    ┌──────────────────────┐
                    │  ProductPageDisplay  │
                    └──────────▲───────────┘
                               │ page_display_id
┌────────────────┐  version_id ┌┴─────────────┐ product_id  ┌──────────────────┐
│ ProductVersion │◀────────────│   Product    │◀────────────│  ProductLicense  │
│                │────────────▶│              │             │  (Paddle pro_…)  │
└────────────────┘ product_id  └──────▲───────┘             └────────▲─────────┘
                                      │ product_id                   │ product_license_id
                                      │                              │
┌────────────────┐  user_id    ┌──────┴───────────────────────────────┴──┐
│      User      │◀────────────│               UserLicense               │
│ (Paddle ctm_…) │             └──────────────────▲──────────────────────┘
└────────────────┘                                │ license_id
                               ┌──────────────────┴───┐ machine_id  ┌──────────────┐
                               │    UserActivation    │────────────▶│ UserMachine  │
                               └──────────────────────┘             └──────────────┘
```

---

## Product tables

Defined in [app/db/models/product.py](app/db/models/product.py).

### `Product`

Software (FxPlug plugin) installed on the user's machine.

| Column            | Type          | Constraints                                                     | Notes                                          |
|-------------------|---------------|-----------------------------------------------------------------|------------------------------------------------|
| `id`              | `VARCHAR(64)` | **PK**                                                          | FxPlug ID, provided by the application itself  |
| `version_id`      | `VARCHAR(40)` | FK → `ProductVersion.id` `ON DELETE SET NULL`, nullable, indexed | Current version. Nullable to break the `Product` ↔ `ProductVersion` cycle (`use_alter`) |
| `page_display_id` | `VARCHAR(40)` | FK → `ProductPageDisplay.id` `ON DELETE RESTRICT`, indexed       |                                                |
| `creation_date`   | `TIMESTAMPTZ` | default `now()`                                                 |                                                |

### `ProductVersion`

| Column         | Type          | Constraints                                         | Notes                  |
|----------------|---------------|-----------------------------------------------------|------------------------|
| `id`           | `VARCHAR(40)` | **PK**, generated `ver_…`                           |                        |
| `product_id`   | `VARCHAR(64)` | FK → `Product.id` `ON DELETE CASCADE`, indexed      |                        |
| `label`        | `VARCHAR(32)` | not null                                            | Display label, e.g. `1.2.0` |
| `description`  | `TEXT`        | nullable                                            |                        |
| `release_date` | `TIMESTAMPTZ` | default `now()`                                     |                        |

### `ProductPageDisplay`

Content shown on the product page.

| Column         | Type            | Constraints                         | Notes                  |
|----------------|-----------------|-------------------------------------|------------------------|
| `id`           | `VARCHAR(40)`   | **PK**, generated `pgd_…`           |                        |
| `name`         | `VARCHAR(255)`  | not null                            |                        |
| `description`  | `TEXT`          | nullable                            |                        |
| `icon`         | `VARCHAR(2048)` | nullable                            | URL or path of the icon |
| `edition_date` | `TIMESTAMPTZ`   | default `now()`, updated on change  |                        |

### `ProductLicense`

License offered on the website (one Paddle product) granting access to a `Product`.

| Column             | Type          | Constraints                                     | Notes                                                    |
|--------------------|---------------|-------------------------------------------------|----------------------------------------------------------|
| `id`               | `VARCHAR(64)` | **PK**                                          | Paddle product ID (`pro_…`)                              |
| `product_id`       | `VARCHAR(64)` | FK → `Product.id` `ON DELETE RESTRICT`, indexed |                                                          |
| `life_duration`    | `INTERVAL`    | nullable                                        | `NULL` = perpetual; otherwise `UserLicense.expires_at = created_at + life_duration` |
| `activation_seats` | `INTEGER`     | default `2`, `CHECK (activation_seats >= 0)`    | Copied into `UserLicense.activation_seats`               |

---

## User tables

Defined in [app/db/models/users.py](app/db/models/users.py).

### `User`

| Column          | Type           | Constraints      | Notes                                           |
|-----------------|----------------|------------------|-------------------------------------------------|
| `id`            | `VARCHAR(64)`  | **PK**           | Paddle customer ID (`ctm_…`)                    |
| `email`         | `VARCHAR(320)` | **UNIQUE**       |                                                 |
| `name`          | `VARCHAR(255)` | nullable         | Full name, as given by Paddle                   |
| `marketing`     | `BOOLEAN`      | default `false`  | Marketing consent                               |
| `subscribed_at` | `TIMESTAMPTZ`  | default `now()`  | Set on first insert, kept on upsert             |

### `UserLicense`

A license key bought by a user.

| Column               | Type          | Constraints                                            | Notes                                                    |
|----------------------|---------------|--------------------------------------------------------|----------------------------------------------------------|
| `id`                 | `VARCHAR(40)` | **PK**, generated `lic_…`                              |                                                          |
| `product_license_id` | `VARCHAR(64)` | FK → `ProductLicense.id` `ON DELETE RESTRICT`, indexed | Paddle product ID                                        |
| `order_id`           | `VARCHAR(64)` | indexed                                                | Paddle transaction ID (`txn_…`)                          |
| `user_id`            | `VARCHAR(64)` | FK → `User.id` `ON DELETE RESTRICT`, indexed           |                                                          |
| `product_id`         | `VARCHAR(64)` | FK → `Product.id` `ON DELETE RESTRICT`, indexed        | Copied from `ProductLicense.product_id`                  |
| `license_key`        | `VARCHAR(64)` | **UNIQUE**                                             | Secret, uppercase `XXXX-XXXX-XXXX-XXXX`, never put in the token |
| `activation_seats`   | `INTEGER`     | default `2`, `CHECK (activation_seats >= 0)`           |                                                          |
| `expires_at`         | `TIMESTAMPTZ` | nullable                                               | `NULL` = perpetual (`pro` edition); a date = `trial`     |
| `created_at`         | `TIMESTAMPTZ` | default `now()`                                        |                                                          |

- `UNIQUE (order_id, product_license_id)` — `uq_UserLicense_order_product_license`: one license per order line, so a webhook retry does not create a duplicate.

### `UserMachine`

A customer machine, shared by every license activated on it.

| Column                | Type           | Constraints               | Notes                                  |
|-----------------------|----------------|---------------------------|----------------------------------------|
| `id`                  | `VARCHAR(40)`  | **PK**, generated `mac_…` |                                        |
| `machine_name`        | `VARCHAR(255)` | nullable                  | Informative, sent by the installer     |
| `machine_fingerprint` | `VARCHAR(80)`  | **UNIQUE**                | `SHA256:` followed by 64 hex characters |
| `created_at`          | `TIMESTAMPTZ`  | default `now()`           |                                        |

### `UserActivation`

Activation of a license on a machine (one seat).

| Column              | Type           | Constraints                                         | Notes                              |
|---------------------|----------------|-----------------------------------------------------|------------------------------------|
| `id`                | `VARCHAR(40)`  | **PK**, generated `act_…`                           |                                    |
| `license_id`        | `VARCHAR(40)`  | FK → `UserLicense.id` `ON DELETE CASCADE`, indexed  |                                    |
| `machine_id`        | `VARCHAR(40)`  | FK → `UserMachine.id` `ON DELETE CASCADE`, indexed  |                                    |
| `app_version`       | `VARCHAR(32)`  | nullable                                            | Informative, sent by the installer |
| `fcpx_version`      | `VARCHAR(32)`  | nullable                                            | Informative                        |
| `macos_version`     | `VARCHAR(128)` | nullable                                            | Informative                        |
| `last_activated_at` | `TIMESTAMPTZ`  | default `now()`, updated on change                  |                                    |

- `UNIQUE (license_id, machine_id)` — `uq_UserActivation_license_machine`: a machine takes only one seat per license; a reactivation refreshes the existing row.

---

## Relationships

| From                          | To                       | Cardinality | On delete  |
|-------------------------------|--------------------------|-------------|------------|
| `Product.page_display_id`     | `ProductPageDisplay.id`  | N → 1       | RESTRICT   |
| `Product.version_id`          | `ProductVersion.id`      | N → 0..1    | SET NULL   |
| `ProductVersion.product_id`   | `Product.id`             | N → 1       | CASCADE    |
| `ProductLicense.product_id`   | `Product.id`             | N → 1       | RESTRICT   |
| `UserLicense.user_id`         | `User.id`                | N → 1       | RESTRICT   |
| `UserLicense.product_license_id` | `ProductLicense.id`   | N → 1       | RESTRICT   |
| `UserLicense.product_id`      | `Product.id`             | N → 1       | RESTRICT   |
| `UserActivation.license_id`   | `UserLicense.id`         | N → 1       | CASCADE    |
| `UserActivation.machine_id`   | `UserMachine.id`         | N → 1       | CASCADE    |
