# RoomSync
### AI-Powered Roommate Matching & Shared Accommodation Platform

## 1. Project Overview

RoomSync is an AI-powered platform designed to help students and individuals find compatible roommates based on their preferences, budgets, and lifestyles.

Finding a suitable roommate can be difficult because people may have different financial limits, daily routines, food habits, cleanliness standards, and accommodation preferences.

RoomSync simplifies this process by calculating compatibility scores and using Generative AI to provide personalized match insights and practical suggestions.

## 2. Problem Statement

Finding a compatible roommate is often an unstructured and time-consuming process. Existing methods generally rely on informal communication and basic listings, making it difficult to evaluate lifestyle compatibility before sharing accommodation.

RoomSync aims to provide a smarter and more organized solution through preference-based matching, AI-generated insights, and accommodation guidance.

## 3. Project Objectives

- Provide a structured platform for finding compatible roommates.
- Match users based on accommodation and lifestyle preferences.
- Calculate compatibility scores using a weighted matching algorithm.
- Generate personalized explanations using Generative AI.
- Provide relevant accommodation advice through Retrieval-Augmented Generation (RAG).
- Automate match-related events using n8n.
- Enable AI-powered access to accommodation knowledge through MCP and OpenClaw.
- Maintain logs of AI requests for monitoring and analysis.

## 4. Key Features

### User Authentication
- User registration and login.
- Secure password handling and JWT-based authentication.

### Preference Management
Users can save their preferences, including:
- City and preferred area.
- Minimum and maximum budget.
- Accommodation type.
- Food preference.
- Lifestyle and sleep schedule.
- Cleanliness standards.
- Smoking and pet preferences.
- Room-sharing preference.

### AI-Powered Roommate Matching
- Calculates compatibility scores using weighted preference comparisons.
- Displays compatible roommate recommendations.
- Shows shared preferences and differences.
- Provides AI-generated match explanations and discussion tips.

### RAG-Based Accommodation Guidance
- Retrieves relevant information from a local accommodation knowledge base.
- Provides context-aware suggestions for common roommate challenges.

### Automation and AI Integrations
- **n8n:** Receives webhook notifications when roommate matches are generated.
- **MCP:** Exposes accommodation knowledge through structured tools.
- **OpenClaw:** Connects to the RoomSync MCP server to access accommodation guidance.
- **AI Usage Logging:** Records AI feature, model, status, response duration, and sanitized error information.

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs | 
| Generative AI | Google Gemini API |
| RAG | Custom Retrieval-Augmented Generation service |
| Automation | n8n |
| AI Agent Integration | OpenClaw |
| Tool Integration | Model Context Protocol (MCP) |
| API Communication | Axios, REST APIs, HTTP Webhooks |
| Version Control | Git and GitHub |

## 6. System Architecture

RoomSync follows a client-server architecture. The React frontend communicates with the Express backend through REST APIs. The backend manages authentication, preferences, matching logic, AI services, and database operations.

The system also integrates external AI and automation components.

### Architecture Flow

```text
                 USER
                   |
                   v
           React Frontend
                   |
              REST APIs
                   |
                   v
            Express Backend
                   |
        +----------+-----------+
        |          |           |
        v          v           v
     Prisma    Matching     AI Services
        |       Engine      (Gemini + RAG)
        |          |           |
        v          |           |
   PostgreSQL      |           |
   (Supabase)      |           |
                   v           v
             Match Results  AI Insights
                   |
                   v
              n8n Webhook

       OpenClaw <----> MCP Server
                          |
                          v
                Accommodation Knowledge
                     Base
```
## 7. AI-Powered Matching and RAG Integration

### 7.1 Compatibility Matching Algorithm

RoomSync uses a weighted scoring algorithm to calculate roommate compatibility.

The matching engine compares user preferences across multiple categories:

| Preference | Weight |
|---|---:|
| City | 25 |
| Budget | 25 |
| Accommodation Type | 10 |
| Food Preference | 10 |
| Lifestyle | 10 |
| Cleanliness | 10 |
| Smoking Preference | 5 |
| Pet Preference | 3 |
| Room Sharing | 2 |
| **Total** | **100** |

The budget score is calculated using the overlap between the two users' budget ranges. Other preferences receive their assigned weights when they match. The final score represents the compatibility percentage, with a maximum of 100.

### 7.2 Gemini AI Integration

RoomSync integrates Google's Gemini API to generate personalized match insights.

For each recommended roommate, Gemini generates:
- Match explanations.
- Shared preferences.
- Differences between users.
- Suggestions for discussion before sharing accommodation.

The compatibility score is calculated by the matching algorithm. Gemini provides explanations and suggestions rather than changing the score.

### 7.3 Retrieval-Augmented Generation (RAG)

RoomSync uses a custom RAG service to retrieve relevant information from its accommodation knowledge base.

The knowledge base covers:
- Budget planning.
- Cleaning responsibilities.
- Sleep schedules and lifestyle.
- Food preferences.
- Smoking policies.
- Pet policies.
- Room-sharing arrangements.
- Communication and conflict resolution.

The RAG service identifies relevant knowledge based on differences between roommate preferences. This information is included as context in the Gemini prompt to generate more relevant and grounded suggestions.

### 7.4 AI Usage Logging

RoomSync maintains an AI usage log in the PostgreSQL database.

The system records:
- AI feature name.
- Model name.
- Request status.
- Request duration.
- Sanitized error information, if applicable.

This helps monitor AI requests without storing prompts, personal preference data, or API keys in the usage logs.

## 8. MCP, OpenClaw and n8n Integration

### 8.1 Model Context Protocol (MCP)

RoomSync includes an MCP server that exposes accommodation knowledge through structured tools.

The MCP server provides two tools:

1. `get_accommodation_guidelines` - Retrieves relevant accommodation guidance based on a user query.
2. `list_accommodation_categories` - Lists all available accommodation knowledge categories.

These tools allow compatible AI applications to access RoomSync's knowledge base.

### 8.2 OpenClaw Integration

OpenClaw is configured as an AI agent connected to the RoomSync MCP server.

It can use the MCP tools to:
- Retrieve accommodation guidelines.
- Access available knowledge categories.
- Answer roommate-related questions using RoomSync's knowledge base.

This integration demonstrates how an external AI agent can interact with RoomSync through MCP.

### 8.3 n8n Automation

RoomSync integrates n8n through an HTTP webhook.

**Workflow: RoomSync - Match Event Automation**

1. A user requests roommate recommendations.
2. The backend generates the matching results.
3. The backend sends a POST request to the n8n webhook.
4. n8n receives the event and processes the workflow.
5. The workflow returns a JSON confirmation response.

The webhook event includes:
- Event name.
- Number of generated matches.
- Event source.
- Timestamp.

This integration demonstrates event-driven workflow automation.

## 9. Database Structure

RoomSync uses PostgreSQL through Supabase, with Prisma as the ORM.

The database contains three main models:

### User
Stores registered user information.

- `id`
- `fullName`
- `email`
- `password`
- `role`
- `createdAt`
- `updatedAt`

### Preference
Stores accommodation and lifestyle preferences linked to a user.

- `id`
- `userId`
- `city`
- `area`
- `minBudget`
- `maxBudget`
- `accommodation`
- `foodPreference`
- `lifestyle`
- `cleanliness`
- `smoking`
- `pets`
- `roomSharing`
- `createdAt`
- `updatedAt`

### AiUsageLog
Stores AI request monitoring information.

- `id`
- `feature`
- `model`
- `status`
- `durationMs`
- `errorMessage`
- `createdAt`

### Database Relationships

- One User can have one Preference record.
- Preferences are linked to users through `userId`.
- AI usage logs are stored separately for monitoring AI requests.
- Roommate recommendations are calculated dynamically and are not stored as a separate database model.

## 10. Backend API Endpoints

The backend exposes REST APIs under `/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/db-test` | Check database connection |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/profile` | Retrieve authenticated user profile |
| POST | `/api/preferences` | Save or update user preferences |
| GET | `/api/matching` | Retrieve roommate matches |

Protected endpoints require JWT authentication through the authorization header.

## 11. Installation and Execution

### Prerequisites

Install the following before running RoomSync:

- Node.js (Node 24 recommended)
- npm
- Git
- PostgreSQL database or Supabase account
- Google Gemini API key

### 11.1 Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd RoomSync
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual GitHub repository URL.

### 11.2 Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder with the following configuration:

```env
PORT=5000
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
N8N_WEBHOOK_URL=http://localhost:5678/webhook/roomsync-match-event
```

Replace the placeholder values with your own credentials. Never upload `.env` or API keys to GitHub.

Generate the Prisma client and synchronize the database:

```bash
npx prisma generate
npx prisma db push
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 11.3 Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### 11.4 n8n Setup

Install and run n8n in a separate terminal:

```bash
npm install -g n8n
n8n
```

Open `http://localhost:5678`, then import or configure the RoomSync match-event workflow and publish it.

Ensure the webhook URL in the backend `.env` matches the published n8n webhook URL.

### 11.5 MCP Server Setup

From the backend directory:

```bash
npm run mcp
```

The MCP server communicates through standard input/output (stdio) and can be connected to compatible MCP clients.

### 11.6 OpenClaw Setup

Install and configure OpenClaw, then connect it to the RoomSync MCP server using the backend MCP server command.

Configure the agent to use the RoomSync accommodation knowledge tools.

### 11.7 Access the Application

Open `http://localhost:5173` in your browser to access RoomSync.

## 12. Testing and Validation

The following functionalities were tested successfully:

| Test Case | Expected Result | Status |
|---|---|---|
| User Registration | New user account created | Passed |
| User Login | Successful authentication | Passed |
| Preference Management | User preferences saved | Passed |
| Roommate Matching | Compatible users displayed with scores | Passed |
| Gemini AI Integration | AI-generated match insights displayed | Passed |
| RAG Integration | Relevant accommodation knowledge retrieved | Passed |
| n8n Automation | Match event received through webhook | Passed |
| AI Usage Logging | AI request details stored in database | Passed |
| MCP Integration | Accommodation knowledge tools responded successfully | Passed |
| OpenClaw Integration | AI agent accessed RoomSync MCP tools | Passed |

## 13. Current Limitations

- The accommodation knowledge base contains predefined guidance rather than dynamically updated external information.
- MCP currently exposes accommodation knowledge tools, not private user records or database operations.
- n8n currently handles match-event notifications rather than a complete notification system.
- The application is configured for local development and requires deployment for public access.
- AI-generated insights depend on the availability of the Gemini API.

## 14. Future Enhancements

- Real-time chat between matched roommates.
- Advanced filtering and sorting of roommate recommendations.
- Location-based accommodation discovery.
- Email and mobile notifications.
- Admin dashboard and analytics.
- More extensive accommodation knowledge and improved retrieval.
- Cloud deployment and production-level security enhancements.

## 15. Conclusion

RoomSync demonstrates how artificial intelligence, preference-based matching, Retrieval-Augmented Generation, and workflow automation can improve the roommate discovery process.

By combining a weighted compatibility algorithm with Gemini-generated insights, MCP-based knowledge access, OpenClaw integration, and n8n automation, the platform provides a structured approach to finding compatible roommates and making shared accommodation decisions easier.