# Notification System

Project Folder Structure

- `logging`: Logging Server

  - Not Implemented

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

- `template`: Template Management Service

  - CRUD operation of template
  - Compilation and Validation of request

- `userValidator`: Validates user (Check in token, blacklist, suppression list)

  - Check user token
  - CRUD operation of Blacklist
  - CRUD operation of Suppression List

- `web`: User Interface of managing Developer Registration and Admin(Management of Template, Blacklist, Suppression)

  - **NOT IMPLEMENTED(UI)**
  - Only Token Creation is implemented

- `webhook`: Send Web-hook service to client for verification of their request

## Setup Locally

> Copy .env.local => .env (Add require values, all present in config file/folder)

1. `docker compose up`: Start the require service, db, cache layer

2. run `./service.sh`

3. run `./worker/sh`

## Test Report

[Test Report](https://docs.google.com/document/d/1plkJDE5Tyo5j0d1XETjCGyW2EM8m6_CZzRCpdRqxjaU/edit?usp=sharing)

Also present in `./test/report/`

To run test: `K6 install`

k6 run ./test/stress_test.js

> change parameter of staging according to need
