# ERD – JobTrack

```mermaid
erDiagram
    "auth.users" ||--|| profiles : "same id"
    "auth.users" ||--o{ applications : owns
    "auth.users" ||--o{ updates : owns
    "auth.users" ||--o{ contacts : owns
    "auth.users" ||--o{ events : owns
    applications ||--o{ updates : has
    applications ||--o{ contacts : has
    applications ||--o{ events : has

    "auth.users" {
        uuid id PK "managed by Supabase"
        text email
    }
    profiles {
        uuid id PK, FK "same id as auth.users"
        text full_name
        boolean interview_reminder
        boolean weekly_summary
        timestamptz created_at
    }
    applications {
        uuid id PK
        uuid user_id FK "auth.users"
        text company "Wix"
        text role
        text stage "applied, screening, interview, offer, rejected, closed"
        text source
        text job_type
        date applied_at
        int follow_up_days "3, 7 or 14"
        text closed_note
        boolean is_favorite
        timestamptz created_at
    }
    updates {
        uuid id PK
        uuid application_id FK
        uuid user_id FK "auth.users"
        text channel "email, whatsapp, phone, note"
        text content
        text new_stage "empty if the stage did not change"
        boolean from_ai
        timestamptz happened_at
        timestamptz created_at
    }
    contacts {
        uuid id PK
        uuid application_id FK
        uuid user_id FK "auth.users"
        text name
        text role
        text phone
        text email
        timestamptz created_at
    }
    events {
        uuid id PK
        uuid application_id FK
        uuid user_id FK "auth.users"
        text type "interview or screening"
        timestamptz starts_at
        timestamptz ends_at "optional"
        text location "place or address"
        text interviewer "optional"
        timestamptz created_at
    }
```
