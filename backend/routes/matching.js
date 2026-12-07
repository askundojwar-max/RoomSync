
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

// Calculate budget compatibility
const calculateBudgetScore = (user, candidate) => {
  const overlap =
    Math.min(user.maxBudget, candidate.maxBudget) -
    Math.max(user.minBudget, candidate.minBudget);

  if (overlap < 0) return 0;

  const smallerRange = Math.min(
    user.maxBudget - user.minBudget,
    candidate.maxBudget - candidate.minBudget
  );

  if (smallerRange === 0) return 25;

  return Math.round((overlap / smallerRange) * 25);
};

// Calculate overall compatibility
const calculateMatchScore = (user, candidate) => {
  let score = 0;

  if (user.city.toLowerCase() === candidate.city.toLowerCase()) {
    score += 25;
  }

  score += calculateBudgetScore(user, candidate);

  if (user.accommodation === candidate.accommodation) score += 10;
  if (user.foodPreference === candidate.foodPreference) score += 10;
  if (user.lifestyle === candidate.lifestyle) score += 10;
  if (user.cleanliness === candidate.cleanliness) score += 10;
  if (user.smoking === candidate.smoking) score += 5;
  if (user.pets === candidate.pets) score += 3;
  if (user.roomSharing === candidate.roomSharing) score += 2;

  return Math.min(score, 100);
};

// Get compatible roommates
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userPreference = await prisma.preference.findUnique({
      where: {
        userId: req.userId
      }
    });

    if (!userPreference) {
      return res.status(404).json({
        success: false,
        message: 'Please save your preferences first.'
      });
    }

    const candidates = await prisma.preference.findMany({
      where: {
        userId: {
          not: req.userId
        },
        city: {
          equals: userPreference.city,
          mode: 'insensitive'
        }
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true
          }
        }
      }
    });

    const matches = candidates.map(candidate => ({
      user: candidate.user,
      compatibilityScore: calculateMatchScore(
        userPreference,
        candidate
      )
    }));

    matches.sort(
      (a, b) => b.compatibilityScore - a.compatibilityScore
    );

    res.status(200).json({
      success: true,
      message: 'Roommate matches fetched successfully!',
      totalMatches: matches.length,
      matches
    });

  } catch (error) {
    console.error('Matching error:', error);

    res.status(500).json({
      success: false,
      message: 'Could not fetch roommate matches.'
    });
  }
});

module.exports = router;
