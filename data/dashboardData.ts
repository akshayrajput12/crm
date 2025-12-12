export interface DashboardStat {
    label: string;
    value: string;
    change: string;
    changeLabel: string;
    isPositive: boolean;
}

export interface DataLeadsMetric {
    totalLeads: string;
    leadsQualified: string;
    newLeads: string;
    conversionRate: string;
    conversionPercent: number;
}

export interface CampaignMetric {
    emailSent: string;
    bounceRate: string;
    ctr: string;
    chartData: {
        bounce: number;
        ctr: number;
        sent: number;
    };
}

export interface AWSService {
    name: string;
    fullName: string;
    icon: string;
    status: "Operational" | "Downtime";
    metrics: {
        label: string;
        value: string;
    }[];
}

export interface DLQMetric {
    depth: string;
    status: string;
    statusColor: string; // "green" | "red" etc
    messagesSent: string;
    errorRate: string;
    alert: string;
}

export interface DashboardData {
    userId: string; // Linking data to user
    stats: DashboardStat[];
    leads: DataLeadsMetric;
    campaigns: CampaignMetric;
    aws: AWSService[];
    dlq: DLQMetric;
}

const mockDashboardData: Record<string, DashboardData> = {
    "u_1": {
        userId: "u_1",
        stats: [
            {
                label: "Total Revenue",
                value: "$ 20,100",
                change: "+8.3%",
                changeLabel: "vs last quarter",
                isPositive: true,
            },
            {
                label: "Sales Overview",
                value: "$ 20,100",
                change: "-8.3%",
                changeLabel: "vs last Month",
                isPositive: false,
            },
            {
                label: "Total Profit",
                value: "$ 20,100",
                change: "+8.3%",
                changeLabel: "vs last quarter",
                isPositive: true,
            },
        ],
        leads: {
            totalLeads: "2M",
            leadsQualified: "1M",
            newLeads: "500",
            conversionRate: "10.4%",
            conversionPercent: 60,
        },
        campaigns: {
            emailSent: "42k+",
            bounceRate: "10%",
            ctr: "20%",
            chartData: {
                bounce: 10,
                ctr: 30,
                sent: 45,
            },
        },
        aws: [
            {
                name: "SNS",
                fullName: "Simple Notification service",
                icon: "bell",
                status: "Operational",
                metrics: [
                    { label: "Notification Delivered", value: "1,490" },
                    { label: "Failed notification", value: "10" },
                    { label: "Delivery Rate", value: "99.7%" },
                ],
            },
            {
                name: "SES",
                fullName: "Simple Email service",
                icon: "mail",
                status: "Operational",
                metrics: [
                    { label: "Email Sent", value: "1,300" },
                    { label: "Open Rate", value: "10%" },
                    { label: "Delivery Rate", value: "89%" },
                ],
            },
            {
                name: "SQS",
                fullName: "Simple Queue service",
                icon: "inbox",
                status: "Operational",
                metrics: [
                    { label: "Messages in Queue", value: "1,400" },
                    { label: "Messages in Flight", value: "1,250" },
                    { label: "Oldest Message Age", value: "1h 40m" },
                ],
            },
        ],
        dlq: {
            depth: "40 Moderate",
            status: "Healthy",
            statusColor: "green",
            messagesSent: "125",
            errorRate: "10%",
            alert: "DLQ depth spike detected at 15:00 (100 messages)",
        },
    }
};

// Simulate backend fetch
export const getDashboardData = async (userId: string): Promise<DashboardData | null> => {
    // Simulate network delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockDashboardData[userId] || mockDashboardData["u_1"]);
        }, 300);
    });
};
