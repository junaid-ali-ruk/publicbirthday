export interface Birthday {
    id: string;
    username: string;
    birthdate: string;
    created_at: string;
}

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export type Database = {
    public: {
        Tables: {
            birthdays: {
                Row: {
                    id: string;
                    username: string;
                    birthdate: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    username: string;
                    birthdate: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    username?: string;
                    birthdate?: string;
                    created_at?: string;
                };
                Relationships: [];
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
};

export interface ActionResponse<T = null> {
    success: boolean;
    data?: T;
    error?: string;
}
