class LeadService {
    static qualifyLead(leadData) {
        const { budget, name } = leadData;

        let score = 50;
        let zone = 'Zone 3 (Standard Follow-up)';

        if (budget >= 500000) {
            score = 95;
            zone = 'Zone 1 (Immediate Agent Follow-up - High Priority)';
        } else if (budget >= 200000) {
            score = 75;
            zone = 'Zone 2 (Priority Nurture Campaign)';
        }

        return {
            leadName: name,
            qualificationScore: score,
            recommendedAction: zone,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = LeadService;
