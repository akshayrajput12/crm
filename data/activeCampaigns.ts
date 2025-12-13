import { CampaignAnalytics } from "./campaignHistory";

export interface ActiveCampaignItem {
    id: string;
    name: string;
    startDate: string;
    status: 'ongoing';
    analytics: CampaignAnalytics;
}

const MOCK_ACTIVE_CAMPAIGNS: ActiveCampaignItem[] = [
    {
        id: "active_001",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        status: 'ongoing',
        analytics: {
            emailSent: { count: 1500, percentage: "100% Complete" },
            queued: { count: 0, status: "Processed" },
            delivered: { count: 1500, rate: "100% rate" },
            bounced: { count: 200, rate: "13.4% rate" },
            ctr: { count: 1200, rate: "80.3% rate" }
        }
    },
    {
        id: "active_002",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        status: 'ongoing',
        analytics: {
            emailSent: { count: 1200, percentage: "80% Complete" },
            queued: { count: 300, status: "Processing..." },
            delivered: { count: 1160, rate: "77.7% rate" },
            bounced: { count: 200, rate: "13.4% rate" },
            ctr: { count: 500, rate: "33.3% rate" }
        }
    },
    {
        id: "active_003",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        status: 'ongoing',
        analytics: {
            emailSent: { count: 500, percentage: "20% Complete" },
            queued: { count: 2000, status: "Processing..." },
            delivered: { count: 480, rate: "96% rate" },
            bounced: { count: 20, rate: "4% rate" },
            ctr: { count: 100, rate: "20% rate" }
        }
    },
    {
        id: "active_004",
        name: "Q1 Product launch Campaign",
        startDate: "05 Nov, 2025",
        status: 'ongoing',
        analytics: {
            emailSent: { count: 500, percentage: "20% Complete" },
            queued: { count: 2000, status: "Processing..." },
            delivered: { count: 480, rate: "96% rate" },
            bounced: { count: 20, rate: "4% rate" },
            ctr: { count: 100, rate: "20% rate" }
        }
    }
];

export const getActiveCampaigns = async (): Promise<ActiveCampaignItem[]> => {
    // Simulate API delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_ACTIVE_CAMPAIGNS);
        }, 800);
    });
};
