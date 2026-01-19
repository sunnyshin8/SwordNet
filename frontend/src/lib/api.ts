const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
}

export const api = {
    subscribers: {
        get: (id: string) => fetchWithAuth(`/subscribers/${id}`),
        register: (data: any) => fetchWithAuth('/subscribers/register', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    },
    compliance: {
        createRequest: (data: any) => fetchWithAuth('/compliance/requests', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        getRequests: () => fetchWithAuth('/compliance/requests?status=pending'),
        approveRequest: (id: string) => fetchWithAuth(`/compliance/requests/${id}/approve`, {
            method: 'POST',
        }),
    },
    audit: {
        getTrail: () => fetchWithAuth('/audit-trail'),
    }
};
