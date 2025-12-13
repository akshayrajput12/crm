export interface SidebarLink {
    label: string;
    icon: string;
    href: string;
    subItems?: SidebarLink[];
}

export interface SidebarData {
    mainLinks: SidebarLink[];
    secondaryLinks: SidebarLink[];
}

export const sidebarData: SidebarData = {
    mainLinks: [
        { label: "Dashboard", icon: "dashboard", href: "/crm/dashboard" },
        {
            label: "Sales CRM",
            icon: "crm",
            href: "#",
            subItems: [
                { label: "My Pipelines", icon: "dot", href: "/crm/sales-crm/pipelines" },
                { label: "New Leads", icon: "dot", href: "/crm/sales-crm/leads" },
                { label: "Total Leads", icon: "dot", href: "/crm/sales-crm/total-leads" },
                { label: "Qualified Leads", icon: "dot", href: "/crm/sales-crm/qualified-leads" },
                { label: "Leads Summary", icon: "dot", href: "/crm/sales-crm/leads-summary" }
            ]
        },
        {
            label: "Invoices",
            icon: "invoice",
            href: "#",
            subItems: [
                { label: "New Invoice", icon: "dot", href: "/crm/invoices/new-invoice" },
                { label: "Invoices History", icon: "dot", href: "/crm/invoices/history" },
                { label: "Invoices Summary", icon: "dot", href: "/crm/invoices/summary" }
            ]
        },
        { label: "Accounting", icon: "accounting", href: "/crm/accounting" },
        { label: "Inventory", icon: "inventory", href: "/crm/inventory" },
    ],
    secondaryLinks: [
        {
            label: "Campaign Builder",
            icon: "campaign_builder",
            href: "#",
            subItems: [
                { label: "Build a new Campaign", icon: "dot", href: "/crm/campaign/new-campaign" },
                { label: "Campaign History", icon: "dot", href: "/crm/campaign/history" },
                { label: "Active Campaign", icon: "dot", href: "/crm/campaign/active" }
            ]
        },
        {
            label: "AWS Services",
            icon: "cloud",
            href: "#",
            subItems: [
                { label: "SES", icon: "dot", href: "/crm/aws/ses" },
                { label: "SNS", icon: "dot", href: "/crm/aws/sns" }
            ]
        },
        { label: "Analytics & Reports", icon: "analytics", href: "/crm/analytics" },
    ]
};
