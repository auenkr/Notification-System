# Notifier Service

- `notifier`: Notification Sending related services

  - `server`: The main server for receiving request `/api/v1/send`

    - Do debouncing of same request
    - Validates user(Using Validation service)
    - Validates Template
    - Add final result to queue

  - `worker`:

    - `email`: Sending final email request to provider
      - Form actual email body by requesting Template Server
      - `SES`: Worker using Amazon SES
      - `Mailgun`: Worker using Mailgun
    - `sms`: Sending final sms request to provider
      - **NOT IMPLEMENTED**
    - `dbWriter`: Notification Request are written Asynchronously,
      - **NOT IMPLEMENTED**
      - Write to db in Batch

  - `orchestrator`: The worker orchestrator

    - Worker ask this service for work(sending notification)
    - It maintains the records of each provider

