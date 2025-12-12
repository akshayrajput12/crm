export interface Business {
    id: string;
    name: string;
    address?: string;
    logo?: string;
}

export interface Client {
    id: string;
    name: string;
    email: string;
    address?: string;
}

const mockBusinesses: Record<string, Business[]> = {
    "u_1": [
        // Initially empty or populated? Image shows selection dropdown but "No business selected" content.
        // I'll provide a few options for the dropdown but default state will be null selected.
        { id: "b1", name: "Tech Solutions Inc." },
        { id: "b2", name: "Creative Studio" }
    ]
};

const mockClients: Record<string, Client[]> = {
    "u_1": [
        { id: "c1", name: "Acme Corp", email: "contact@acme.com" },
        { id: "c2", name: "Global Industries", email: "info@global.com" }
    ]
};

export const getUserBusinesses = async (userId: string): Promise<Business[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockBusinesses[userId] || []), 300);
    });
};

export const getUserClients = async (userId: string): Promise<Client[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockClients[userId] || []), 300);
    });
};
