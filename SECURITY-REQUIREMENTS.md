# University Bookstore — response contract

All data is synthetic. Test identities exist only inside test fixtures; normal server startup has no authentication provider. No public deployment is intended. The core handler is framework-independent; install Express 5.3.0 in Lab 3 to exercise the same handler through Express.

| ID | Requirement | Contract |
|---|---|---|
| REQ-AUTHZ-01 | Owners and administrators may read an existing order. Others are denied. | GET /api/orders/5001 (Alice) 200; /5002 (Alice) 403; no/invalid identity 401; unknown order for authenticated user 404. |
| REQ-ADMIN-01 | Only administrators may read summary. | GET /api/admin/summary: admin 200 {"orderCount":3}; student 403; no identity 401. |
| REQ-INPUT-01 | Search query must occur once, be a string, contain non-whitespace, and be 1–80 Unicode code points. | GET /api/search?q=Security 200, 1 record; invalid/missing/repeated q 400. |
| REQ-ERROR-01 | Errors shall disclose only the documented generic error message. | 401 {"error":"authentication required"}; 403 {"error":"forbidden"}; 400 {"error":"invalid search"}; 404 {"error":"not found"}; 500 {"error":"internal error"}. |
| REQ-DEPENDENCY-01 | Review known component advisories; fail CI on high/critical findings; assess context and retest. | npm audit --audit-level=high; registry failures are not clean reports. |
| REQ-CI-01 | Mandatory checks must pass before merging to main. | verify job + required status check where supported. |

Public endpoints: GET /health → {"status":"ok"}; GET /api/books → three synthetic books. All responses are JSON with no-store and nosniff. This deliberately small policy returns 403 for known forbidden orders, which can disclose existence; a different policy may use consistent 404 responses.
