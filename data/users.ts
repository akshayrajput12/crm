export interface User {
    id: string;
    email: string;
    password: string;
    name: string;
    role: string;
    avatar?: string;
}

export const users: User[] = [
    {
        id: "u_1",
        email: "user@example.com",
        password: "password123", // In a real app, this should be hashed!
        name: "Amanda User", // Matching the sidebar "Hello Amanda"
        role: "admin",
        avatar: "/avatar.jpg"
    },
    {
        id: "u_2",
        email: "demo@whuups.com",
        password: "demo",
        name: "Jane Smith",
        role: "user",
    },
];

// Simulation helper to get current user from localStorage (conceptually)
export const getCurrentUser = (): User | null => {
    if (typeof window === 'undefined') return null;
    const isAuth = localStorage.getItem("isAuthenticated");
    if (isAuth === "true") {
        // For now, default to the first user if authenticated
        return users[0];
    }
    return null;
};
