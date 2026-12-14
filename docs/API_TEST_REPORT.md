# KreolCulture — API Testing Report

## 1. Project Information

| Field | Details |
|---|---|
| Project | KreolCulture |
| Development Phase | Week 1 |
| Testing Type | Functional API Testing |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| Testing Tools | Postman, Node.js Fetch API and Assert |
| Environment | Local Development |
| Base URL | http://127.0.0.1:5000/api |
| Developer | Hitarth Purani |

## 2. Testing Objective

The objective of API testing is to verify backend availability, database connectivity, published story retrieval, individual story retrieval, searching, category filtering, featured story filtering, pagination and error handling.

The tests verify successful responses and expected error responses from the temporary development backend.

## 3. Test Cases and Results

| Test ID | Test Description | Expected Result | Status |
|---|---|---|---|
| API-01 | Backend health | HTTP 200 and database connected | PASS |
| API-02 | Published stories | HTTP 200 and published story array | PASS |
| API-03 | Story detail | HTTP 200 and correct article | PASS |
| API-04 | Invalid story slug | HTTP 404 | PASS |
| API-05 | Category filter | Matching category records | PASS |
| API-06 | Search stories | Matching search results | PASS |
| API-07 | Featured stories | Featured records only | PASS |
| API-08 | Pagination limit | Requested record limit respected | PASS |
| API-09 | Pagination next page | Non-duplicate next-page records | PASS |
| API-10 | Empty search results | HTTP 200 with empty array | PASS |
| API-11 | Unknown endpoint | HTTP 404 | PASS |

## 4. Testing Summary

| Metric | Result |
|---|---:|
| Total test cases | 11 |
| Passed | 11 |
| Failed | 0 |
| Pending | 0 |
| Success rate | 100% |

Success Rate = (Passed Tests / Total Tests) × 100

Success Rate = (11 / 11) × 100 = 100%

Overall Result: PASS

## 5. Functional Areas Covered

- Backend availability
- MongoDB connectivity
- Published story retrieval
- Individual story retrieval
- Category-based filtering
- Keyword-based searching
- Featured story filtering
- Pagination
- Empty result handling
- Invalid story handling
- Unknown endpoint handling

## 6. Automated Testing

The automated testing script is located at:

```text
dev-backend/scripts/testApi.js
```

Execute the following command from the project root while the backend is running:

```bash
npm run test:api
```

The testing script uses the Node.js Fetch API to send HTTP requests and the built-in Assert module to verify expected responses.

## 7. Current Limitations

Testing was performed against the temporary local development backend.

The following areas are outside the current API testing scope:

- Official shared core authentication
- User registration and login APIs
- Session management
- Server-side role-based authorization
- Administrative write operations
- Member-specific story operations
- Production API compatibility

These areas require official shared core integration and additional testing.

## 8. Conclusion

All 11 API test cases passed according to the recorded local testing results, achieving a success rate of 100%.

The tested development backend supports published story retrieval, searching, filtering, pagination and expected error responses.

The results establish a functional local API foundation for the Week 1 implementation. Further testing will be required after integration with the mentor-provided shared core and official endpoint documentation.