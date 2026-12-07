
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { z } from 'zod';

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const accommodationKnowledge = require(
  '../knowledge/accommodationKnowledge.js'
);

const {
  retrieveRelevantKnowledge,
  buildKnowledgeContext
} = require('../services/ragService.js');

const server = new McpServer({
  name: 'roomsync-mcp-server',
  version: '1.0.0'
});

// Tool 1: Search accommodation guidelines
server.registerTool(
  'get_accommodation_guidelines',
  {
    title: 'Get Accommodation Guidelines',
    description:
      'Search RoomSync accommodation knowledge for relevant roommate guidance.',
    inputSchema: {
      query: z.string().min(3).describe(
        'Question or topic such as budget, cleaning, sleep schedules, smoking or pets'
      )
    }
  },
  async ({ query }) => {
    const results = retrieveRelevantKnowledge(query);
    const context = buildKnowledgeContext(query);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            query,
            totalResults: results.length,
            guidelines: context
          }, null, 2)
        }
      ]
    };
  }
);

// Tool 2: List available knowledge categories
server.registerTool(
  'list_accommodation_categories',
  {
    title: 'List Accommodation Categories',
    description:
      'List the topics available in the RoomSync accommodation knowledge base.',
    inputSchema: {}
  },
  async () => {
    const categories = accommodationKnowledge.map(
      item => item.category
    );

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(categories, null, 2)
        }
      ]
    };
  }
);

// Start the MCP server over standard input/output
serveStdio(() => server);
