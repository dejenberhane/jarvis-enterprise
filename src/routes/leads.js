const express = require('express');
const router = express.Router();
const LeadService = require('../services/leadService');

router.post('/qualify', (req, res) => {
    try {
        const result = LeadService.qualifyLead(req.body);
        res.json({
            status: 'success',
            message: 'AI Lead Qualification Engine analyzed lead successfully.',
            data: result
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

module.exports = router;
