export interface CampaignAnalytics {
    emailSent: { count: number; percentage: string };
    queued: { count: number; status: string };
    delivered: { count: number; rate: string };
    bounced: { count: number; rate: string };
    ctr: { count: number; rate: string };
}

export interface CampaignHistoryItem {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    status: 'completed' | 'active' | 'draft'; // simple status
    analytics: CampaignAnalytics;
}

const MOCK_CAMPAIGN_HISTORY: CampaignHistoryItem[] = [
    {
        id: "camp_001",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        endDate: "03 Dec, 2025",
        status: 'completed',
        analytics: {
            emailSent: { count: 1500, percentage: "100% Complete" },
            queued: { count: 0, status: "Processed" },
            delivered: { count: 1500, rate: "100% rate" },
            bounced: { count: 200, rate: "13.4% rate" },
            ctr: { count: 1200, rate: "80.3% rate" }
        }
    },
    {
        id: "camp_002",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        endDate: "03 Dec, 2025",
        status: 'completed',
        analytics: {
            emailSent: { count: 1200, percentage: "80% Complete" },
            queued: { count: 300, status: "Processing..." },
            delivered: { count: 1160, rate: "77.7% rate" },
            bounced: { count: 200, rate: "13.4% rate" },
            ctr: { count: 500, rate: "33.3% rate" }
        }
    },
    {
        id: "camp_003",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        endDate: "03 Dec, 2025",
        status: 'completed',
        analytics: {
            emailSent: { count: 2000, percentage: "100% Complete" },
            queued: { count: 0, status: "Processed" },
            delivered: { count: 1950, rate: "97.5% rate" },
            bounced: { count: 50, rate: "2.5% rate" },
            ctr: { count: 1800, rate: "92% rate" }
        }
    },
    {
        id: "camp_004",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        endDate: "03 Dec, 2025",
        status: 'completed',
        analytics: {
            emailSent: { count: 1500, percentage: "100% Complete" },
            queued: { count: 0, status: "Processed" },
            delivered: { count: 1500, rate: "100% rate" },
            bounced: { count: 200, rate: "13.4% rate" },
            ctr: { count: 1200, rate: "80.3% rate" }
        }
    }
];

export const getCampaignHistory = async (): Promise<CampaignHistoryItem[]> => {
    // Simulate API delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_CAMPAIGN_HISTORY);
        }, 800);
    });
};
