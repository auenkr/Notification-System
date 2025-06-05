# orchestrator

HTTP server

## Function 

1. Manage Vender Limit

Endpoint:

1. Get Notification to send

- GET /api/v1/notify?type={type}

type: email, sms

> Check it the vendor limit is not exceeded

-- maintain a counter of send notification via that email

> Get notification from queue_type

> return notificationData


2. Update Notification status (acknowledge/mark)

- POST /api/v1/notify

> Update notification status in DB

> Remove notification from queue (Mark as acknowledged)

