export interface UserProfile {
    id: string;
    fullName: string;
    email: string;
    phoneNumber?: string;
    avatar?: string;
    role: string;
}

export interface UpdateProfileInput {
    fullName?: string;
    phoneNumber?: string;
}