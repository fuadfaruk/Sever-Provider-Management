export interface User {
    id: number;
    username: string;
    role: 'ADMIN' | 'STAFF';
}

export interface Client {
    id: number;
    name: string;
    contactInfo: string;
    address: string;
    status: 'ACTIVE' | 'INACTIVE';
}

export interface ServiceProvider {
    id: number;
    name: string;
    specialization: string;
    contactInfo: string;
    availability: string;
}

export interface Appointment {
    id: number;
    clientId: number;
    providerId: number;
    clientName?: string;
    providerName?: string;
    appointmentDate: string; // ISO string
    status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
    notes?: string;
}

export interface AuthResponse {
    token: string;
    role: 'ADMIN' | 'STAFF';
}
