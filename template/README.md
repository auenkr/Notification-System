# Template Mangement service

- CRUD Operation for template Manging
- Is Valid Email
- Render Email


Create Template

1. Get List of template

```http
GET /api/v1/template?id=123
```

> Requirement in Header: Authorization: jwtToken => userId

Query Params:

- Optional, if not given return all

2. Create new Template

```http
POST /api/v1/template?id=123
```

> Requirement in Header: Authorization: jwtToken => userId

3. 
