const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const logAIUsage = async ({
  feature,
  model,
  status,
  durationMs,
  errorMessage = null
}) => {
  try {
    await prisma.aiUsageLog.create({
      data: {
        feature,
        model,
        status,
        durationMs,
        errorMessage
      }
    });
  } catch (error) {
    console.error('AI usage logging failed:', error.message);
  }
};

module.exports = { logAIUsage };