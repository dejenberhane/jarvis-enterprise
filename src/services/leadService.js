class LeadService {
    static qualifyLead(leadData) {
        const { budget, name } = leadData;

        let score = 50;
        let zone = 'Zone 3 (Standard Follow-up)';
        let recommendedTier = 'Starter Home Package';

        if (budget >= 500000) {
            score = 95;
            zone = 'Zone 1 (Immediate Agent Follow-up - High Priority)';
            recommendedTier = 'Luxury Estate & Penthouse Collection';
        } else if (budget >= 200000) {
            score = 75;
            zone = 'Zone 2 (Priority Nurture Campaign)';
            recommendedTier = 'Modern Suburban Family Home';
        }

        return {
            leadName: name,
            qualificationScore: score,
            recommendedAction: zone,
            propertyTier: recommendedTier,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = LeadService;
