export interface FeatureItem {
    icon: "data" | "rocket" | "cloud" | "layers" | "chart" | "shield";
    title: string;
    description: string;
    linkText: string;
    linkHref: string;
}

export interface FeaturesData {
    title: string;
    subtitle: string;
    items: FeatureItem[];
}

export const featuresData: FeaturesData = {
    title: "Key Modules at a Glance",
    subtitle: "Transform Operations and Accelerate Success with Our All-in-One Integrated Platform.",
    items: [
        {
            icon: "data",
            title: "Data Leads Center",
            description: "Effortlessly manage, import, and qualify leads—all in one place.",
            linkText: "Learn More",
            linkHref: "/leads"
        },
        {
            icon: "rocket",
            title: "Campaign Builder",
            description: "Build and launch personalized campaigns that drive real results.",
            linkText: "Learn More",
            linkHref: "/campaigns"
        },
        {
            icon: "cloud",
            title: "AWS Integration",
            description: "Seamless AWS SNS, SES & SQS integration for powerful messaging and workflows.",
            linkText: "Learn More",
            linkHref: "/aws"
        },
        {
            icon: "layers",
            title: "ERP Solutions",
            description: "Empowering Your Business with Seamless, Scalable ERP Solutions.",
            linkText: "Learn More",
            linkHref: "/erp"
        },
        {
            icon: "chart",
            title: "Analytics & Reports",
            description: "Elevate Your Business Strategy Through Precise Data Reports.",
            linkText: "Learn More",
            linkHref: "/analytics"
        },
        {
            icon: "shield",
            title: "Operations & Support",
            description: "Ensuring operational excellence with 24/7 support and efficient workflow management.",
            linkText: "Learn More",
            linkHref: "/support"
        }
    ]
};
