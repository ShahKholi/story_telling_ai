const express = require('express');
const storyController = require('../controllers/storyController');

const router = express.Router();

// Change these paths to match what the client expects
router.post('/generate-story', storyController.generateStory);
router.post('/synthesize', storyController.synthesizeSpeech);

module.exports = router;