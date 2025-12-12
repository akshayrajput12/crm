export interface HeroData {
    headline: {
        line1: string;
        line2: string;
        highlight: string;
    };
    buttons: {
        primary: {
            text: string;
            href: string;
        };
        secondary: {
            text: string;
            href: string;
        };
    };
}

export const heroData: HeroData = {
    headline: {
        line1: "Centralize Your Data Automate Your",
        line2: "workflow",
        highlight: "ERP/CRM"
    },
    buttons: {
        primary: {
            text: "Explore",
            href: "/explore"
        },
        secondary: {
            text: "Request a Demo",
            href: "/demo"
        }
    }
};
