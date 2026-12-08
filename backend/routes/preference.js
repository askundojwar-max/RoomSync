
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

// Fetch saved roommate preferences
router.get('/', authMiddleware, async (req, res) => {
  try {
    const preference = await prisma.preference.findUnique({
      where: {
        userId: req.userId
      }
    });

    return res.status(200).json({
      success: true,
      preference
    });
  } catch (error) {
    console.error('Fetch preferences error:', error);

    return res.status(500).json({
      success: false,
      message: 'Could not fetch preferences.'
    });
  }
});


// Save or update roommate preferences
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      city,
      area,
      minBudget,
      maxBudget,
      accommodation,
      foodPreference,
      lifestyle,
      cleanliness,
      smoking,
      pets,
      roomSharing
    } = req.body;

    if (
      !city ||
      minBudget === undefined ||
      maxBudget === undefined ||
      !accommodation ||
      !foodPreference ||
      !lifestyle ||
      !cleanliness ||
      !roomSharing
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required preferences.'
      });
    }

    if (
      !Number.isInteger(minBudget) ||
      !Number.isInteger(maxBudget) ||
      minBudget < 0 ||
      maxBudget < minBudget
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid budget range.'
      });
    }

    const preference = await prisma.preference.upsert({
      where: {
        userId: req.userId
      },
      update: {
        city,
        area,
        minBudget,
        maxBudget,
        accommodation,
        foodPreference,
        lifestyle,
        cleanliness,
        smoking: smoking ?? false,
        pets: pets ?? false,
        roomSharing
      },
      create: {
        userId: req.userId,
        city,
        area,
        minBudget,
        maxBudget,
        accommodation,
        foodPreference,
        lifestyle,
        cleanliness,
        smoking: smoking ?? false,
        pets: pets ?? false,
        roomSharing
      }
    });

    res.status(200).json({
      success: true,
      message: 'Preferences saved successfully!',
      preference
    });

  } catch (error) {
    console.error('Preference error:', error);

    res.status(500).json({
      success: false,
      message: 'Could not save preferences.'
    });
  }
});

module.exports = router;

