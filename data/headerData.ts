export interface HeaderData {
    logo: {
        text: string;
        description: string;
    };
    navLinks: {
        label: string;
        href: string;
    }[];
    language: {
        code: string;
        flag: string;
    };
    user: {
        avatarUrl: string;
        alt: string;
    };
}

export const headerData: HeaderData = {
    logo: {
        text: "whuups",
        description: "Whuups Logo"
    },
    navLinks: [
        { label: "Explore", href: "/explore" },
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "About Us", href: "/about" },
    ],
    language: {
        code: "EN",
        flag: "/uk-flag.png" // We might use an emoji or simple span for now if no assets
    },
    user: {
        avatarUrl: "/avatar.jpg",
        alt: "User Profile"
    }
};
