export interface Appointment {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    service: string;
}

export interface Pricing {
    service: string;
    price: number; // Price in PKR
}

export interface ContactInfo {
    address: string;
    phone: string;
    email: string;
}