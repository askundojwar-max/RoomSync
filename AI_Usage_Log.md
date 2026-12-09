# RoomSync - AI Usage Log



## 1. Purpose



This document records the use of AI tools during the development and operation of RoomSync: AI-Powered Roommate Matching & Shared Accommodation Platform.



Prompt descriptions are summaries of development tasks, not exact historical transcripts.



## 2. AI Tools Used



| AI Tool | Purpose |

|---|---|

| ChatGPT (OpenAI) | Project planning, code assistance, debugging, testing guidance, and documentation |

| Google Gemini API | AI-powered roommate compatibility explanations |

| OpenClaw with Gemini | Testing and interacting with RoomSync MCP tools |



## 3. AI Usage Records



### Record 1: Project Planning and Architecture



**Tool:** ChatGPT



**Task:** Planning the RoomSync application architecture.



**Prompt Summary:** Guidance on building an AI-powered roommate matching platform using React, Express, PostgreSQL, Prisma, and AI services.



**AI Output:**

- Suggested project architecture and technology integration.

- Recommended authentication and preference management.

- Suggested weighted roommate matching.

- Provided guidance for AI, RAG, MCP, and automation.



**Changes Made:** Used the guidance to structure and implement the main project modules.



**Validation:** Tested the application modules during development.



**Decision:** Accepted relevant suggestions and adapted them to project requirements.



### Record 2: Backend Development and Debugging



**Tool:** ChatGPT



**Task:** Backend implementation and debugging.



**Prompt Summary:** Assistance with authentication, roommate preferences, matching routes, profile photo uploads, and API error handling.



**AI Output:** Code suggestions, debugging steps, and guidance for JWT authentication and database operations.



**Changes Made:** Applied relevant changes to the Express backend.



**Validation:** Tested registration, login, protected routes, preference saving, preference retrieval, and profile functionality.



**Decision:** Accepted suggestions after verifying their behavior.



### Record 3: RAG Knowledge Retrieval



**Tool:** ChatGPT



**Task:** Implementing Retrieval-Augmented Generation for accommodation guidance.



**Prompt Summary:** Guidance on creating an accommodation knowledge base and retrieving relevant information based on roommate preference differences.



**AI Output:** Suggested keyword-based retrieval, knowledge categorization, and context generation.



**Changes Made:** Implemented the RAG service and an eight-category accommodation knowledge base:



1. Budget Planning

2. Cleaning Responsibilities

3. Sleep and Lifestyle

4. Food Preferences

5. Smoking Policies

6. Pet Policies

7. Room Sharing

8. Communication and Conflict Resolution



**Validation:** Created 12 automated tests covering knowledge retrieval, unrelated queries, result limits, context generation, and fallback behavior.



**Decision:** Retained the retrieval implementation after successful testing.



### Record 4: AI-Powered Roommate Matching



**Tool:** Google Gemini API



**Model:** `gemini-3.5-flash-lite`



**Task:** Generating explanations for roommate compatibility results.



**Prompt Summary:** Analyze supplied roommate compatibility data, explain compatibility, identify shared preferences and differences, and suggest practical discussion points. Use retrieved accommodation knowledge as supporting context and return structured JSON.



**AI Output:**

- Compatibility explanations.

- Shared living preferences.

- Differences worth discussing.

- Practical discussion tips.



**Implementation:** The backend sends selected roommate preferences, the existing compatibility score, and retrieved RAG knowledge to Gemini.



**Important:** RoomSync's weighted algorithm calculates the compatibility score. Gemini explains the result and does not calculate or modify the score.



**Validation:** Tested AI-generated match explanations through the application.



**Decision:** Integrated Gemini responses into matching results.



### Record 5: AI Reliability and Usage Logging



**Tool:** ChatGPT and Google Gemini API



**Task:** Improving reliability and monitoring AI requests.



**Prompt Summary:** Assistance with temporary API failure handling and AI usage tracking.



**Changes Made:**

- Added retry handling for temporary Gemini API errors.

- Configured a maximum of three attempts.

- Added increasing retry delays.

- Implemented AI usage logging.



The usage logger records:



| Field | Purpose |

|---|---|

| `feature` | AI feature being used |

| `model` | Model name |

| `status` | Success or failure |

| `durationMs` | Request duration |

| `errorMessage` | Generic error description |



Original prompts, generated responses, and personal roommate preference data are not stored in the AI usage log.



**Validation:** Verified AI responses and confirmed that basic matching remains functional when AI insights are unavailable.



**Decision:** Implemented retry handling, monitoring, and fallback behavior.



### Record 6: MCP and OpenClaw Integration



**Tool:** ChatGPT and OpenClaw with Gemini



**Task:** Integrating accommodation knowledge through MCP.



**Prompt Summary:** Guidance on configuring an MCP server and exposing accommodation knowledge tools.



**Changes Made:** Configured the RoomSync MCP server with:



- `get_accommodation_guidelines`

- `list_accommodation_categories`



**Validation:** Checked MCP server status and tested the available tools locally.



**Decision:** Retained the integration after local testing.



### Record 7: Testing and Documentation



**Tool:** ChatGPT



**Task:** Automated testing, CI configuration, and technical documentation.



**Prompt Summary:** Assistance with backend unit tests, GitHub Actions configuration, test result review, and documentation.



**Changes Made:**

- Added automated RAG service tests.

- Added authentication middleware tests.

- Configured GitHub Actions for backend testing.

- Updated testing documentation.



**Validation:**



| Test Category | Total | Passed | Failed |

|---|---:|---:|---:|

| Manual production tests | 12 | 12 | 0 |

| Automated unit tests | 17 | 17 | 0 |

| **Combined** | **29** | **29** | **0** |



**Decision:** Accepted relevant suggestions and verified the resulting changes.



## 4. AI Output Verification



AI-generated suggestions were reviewed and tested before being retained.



Verification included:

- Reviewing generated code.

- Testing backend API endpoints.

- Verifying database operations.

- Testing authentication and protected routes.

- Validating compatibility calculations.

- Testing Gemini-generated explanations.

- Checking fallback behavior.

- Executing automated unit tests.

- Performing production testing.



## 5. Limitations and Responsible AI Usage



- AI-generated explanations may be unavailable because of API errors or service limits.

- Gemini does not calculate the actual compatibility score.

- Retrieved accommodation knowledge supports AI-generated explanations.

- AI recommendations are guidance, not guaranteed outcomes.

- Personal roommate preference data is not stored in the AI usage log.

- AI-generated code and suggestions are reviewed and tested before implementation.



## 6. Conclusion



AI tools supported the planning, development, debugging, testing, and documentation of RoomSync.



Google Gemini provides AI-powered roommate explanations, while the rule-based matching algorithm calculates compatibility scores. RAG supplies relevant accommodation knowledge to improve the usefulness of generated explanations.



The project combines traditional backend logic with AI-assisted recommendations, usage monitoring, automated testing, and fallback handling.



