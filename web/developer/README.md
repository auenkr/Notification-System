# Developer Interface for Notification System

## Features

1. Developer Authentication
    - Login
    - Signup
    - Logout

<!-- 2. Developer Domain registration(Do not implement this, for now. Just use a common domain)
    - Add Domain
    - Remove Domain
    - Domain Verification
    - SPF setup
    - Verify DKIM domain identity -->

3. Get API key for sending notifications using that Domain
    - Get API for sending domain    

4. Template Management (Different Microservice)
    - Create
    - Update
    - Delete
    - Verifications

5. See Logs (Different Microservice)
    - Get Logs
    - Get Analytics

6. Set Notifier endpoints(webhook) (Different Microservice)
    - Set Notifier endpoints(webhook)
    - Remove Notifier endpoints(webhook)

## Tech Stack

1. Frontend: Next.js, TypeScript, TailwindCSS, ShadcnUI

2. Backend: Next.js(routes not server components), TypeScript
    - Do not use server components

3. Database: Postgres

## API Reference

### Authentication

1. Login

```http
POST /api/v1/auth/login
```

2. Signup

```http
POST /api/v1/auth/signup
```

3. Logout

```http
POST /api/v1/auth/logout
```

<!-- ### Developer Domain registration (Do not implement this, for now. Just use a common domain)

1. Add Domain
2. Remove Domain
3. Domain Verification
4. SPF setup
5. Verify DKIM domain identity -->

### Get API Token for sending notifications

Just use the API of the notification microservice

1. Create API token

```http
POST /api/v1/token
```

2. Delete API token

```http
DELETE /api/v1/token
```

3. Validate User

```http
GET /api/valid
```

### Template Management (Different Microservice)

Just use the API of the template microservice

1. Create

```http
POST /api/v1/templates
```

2. Update

```http
PUT /api/v1/templates
```

3. Delete

```http
DELETE /api/v1/templates
```

4. Verifications

```http
GET /api/v1/templates
```

### See Logs (Different Microservice)

Just use the API of the logging microservice

1. Create Log

```http
POST /api/v1/logs
```

2. Get Logs

```http
GET /api/v1/logs
```

### Set Notifier endpoints(webhook) (Different Microservice)

Just use the API of the notification microservice

1. Set Notifier endpoints(webhook)

```http
POST /api/v1/notify
```

2. Remove Notifier endpoints(webhook)

```http
DELETE /api/v1/notify
```
