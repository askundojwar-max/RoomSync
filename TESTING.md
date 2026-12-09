# RoomSync - Software Testing Report

**Project:** RoomSync: AI-Powered Roommate Matching \& Shared Accommodation Platform  
**Testing Date:** 9 December 2026  
**Environment:** Production (Vercel, Render and Supabase)  
**Testing Type:** Manual Functional and Integration Testing

## 1\. Test Cases

|ID|Feature|Test Procedure|Expected Result|Actual Result|Status|
|-|-|-|-|-|-|
|TC-01|Backend Health|Send GET request to /api/health|Backend reports Healthy|success=true, status=Healthy|PASS|
|TC-02|Database Connection|Send GET request to /api/db-test|Database connection succeeds|success=true, database connected|PASS|
|TC-03|User Registration|Register a new test account through the application|Account is created successfully|Registration succeeded|PASS|
|TC-04|Valid Login|Log in using valid account credentials|User is authenticated and dashboard opens|Login succeeded and dashboard opened|PASS|
|TC-05|Invalid Login|Submit nonexistent email and incorrect password|Login is rejected|HTTP 401 Unauthorized|PASS|
|TC-06|Save Preferences|Enter roommate preferences and save|Preferences are stored|Save succeeded|PASS|
|TC-07|Retrieve Preferences|Refresh preferences page|Previously saved preferences appear|Saved values appeared after refresh|PASS|
|TC-08|Protected Preferences API|Request GET /api/preferences without JWT|Access is denied|HTTP 401 Unauthorized|PASS|
|TC-09|Protected Profile API|Request GET /api/auth/profile without JWT|Access is denied|HTTP 401 Unauthorized|PASS|
|TC-10|Roommate Matching|Open Explore Matches using test accounts|Compatible roommate results appear|Test User displayed with 75% compatibility|PASS|
|TC-11|AI Match Insights|Inspect generated match explanation and tips|AI explains shared preferences and differences|Explanation and discussion tips displayed|PASS|
|TC-12|Profile Photo|Upload and display profile photo|Photo is uploaded and displayed|Photo upload and display verified|PASS|

## 2\. Test Environment

* Frontend: React and Vite, deployed on Vercel.
* Backend: Node.js and Express, deployed on Render.
* Database: PostgreSQL hosted on Supabase.
* ORM: Prisma.
* Authentication: JWT.
* AI service: Google Gemini API.
* API testing: PowerShell HTTP requests and browser-based application testing.

## 3\. Testing Summary

* Total documented test cases: 12
* Passed: 12
* Failed: 0
* Testing approach: Manual functional and integration testing.

## 4\. Important Testing Notes

1. The API authorization tests verified that protected endpoints reject requests without authentication.
2. The database test verified connectivity. Registration, preference saving and matching provided additional evidence of database functionality.
3. AI matching was tested using actual test-account preferences.
4. The profile photo workflow was verified through the deployed application.
5. These results are manual test results. They do not represent an automated unit or integration test suite.
6. Production n8n webhook integration remains pending. The local workflow was tested separately.

## 5\. Conclusion

The main RoomSync application features were manually tested in the production environment. The tested authentication, database connectivity, preference management, roommate matching, AI insights and profile photo workflows behaved as expected.





## 6. Automated Unit Testing



RoomSync uses Node.js built-in testing modules:



- `node:test` for executing test cases.

- `node:assert/strict` for validating expected results.



### Automated Test Coverage



| Test File | Area Tested | Test Cases |

|---|---|---:|

| `tests/ragService.test.js` | RAG knowledge retrieval and context generation | 12 |

| `tests/authMiddleware.test.js` | JWT authentication middleware | 5 |

| **Total** | | **17** |



### Automated Test Results



| Metric | Result |

|---|---:|

| Total automated tests | 17 |

| Passed | 17 |

| Failed | 0 |

| Skipped | 0 |



All 17 automated tests passed locally using:



```bash

npm test

```



### Automated Test Scenarios



**RAG Service**

- Retrieval of all eight accommodation knowledge categories.

- Handling of unrelated queries.

- Result limit enforcement.

- Knowledge context generation.

- Fallback response when no relevant knowledge is found.



**Authentication Middleware**

- Missing authorization header.

- Invalid authorization header format.

- Invalid JWT token.

- Expired JWT token.

- Valid JWT token and user ID extraction.



## 7. Continuous Integration



RoomSync uses GitHub Actions to automate backend testing.



Workflow file: `.github/workflows/backend-tests.yml`



The workflow runs on:

- Pushes to the `main` branch.

- Pull requests targeting the `main` branch.



### CI Pipeline Steps



1. Checks out the repository.

2. Sets up Node.js 22.

3. Installs dependencies using `npm ci`.

4. Executes automated tests using `npm test`.



The workflow reports success when all automated tests pass and failure when a test fails.



## 8. Overall Testing Summary



| Testing Type | Total | Passed | Failed |

|---|---:|---:|---:|

| Manual production tests | 12 | 12 | 0 |

| Automated unit tests | 17 | 17 | 0 |

| **Combined** | **29** | **29** | **0** |



Manual integration testing and automated unit testing are reported separately because they validate different aspects of the application.





