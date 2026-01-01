'use server';

import { supabase } from '@/lib/supabase';
import type { Birthday, ActionResponse } from '@/lib/types';

export async function addBirthday(formData: FormData): Promise<ActionResponse<Birthday>> {
    const username = formData.get('username') as string;
    const birthdate = formData.get('birthdate') as string;

    if (!username || !birthdate) {
        return { success: false, error: 'Username and birthdate are required' };
    }

    // Check if username already exists
    const { data: existing } = await supabase
        .from('birthdays')
        .select('id')
        .ilike('username', username)
        .single();

    if (existing) {
        return { success: false, error: 'Username already exists' };
    }

    const { data, error } = await supabase
        .from('birthdays')
        .insert({ username: username.trim(), birthdate })
        .select()
        .single();

    if (error) {
        return { success: false, error: error.message };
    }

    return { success: true, data };
}

export async function searchUser(username: string): Promise<ActionResponse<Birthday>> {
    if (!username) {
        return { success: false, error: 'Username is required' };
    }

    const { data, error } = await supabase
        .from('birthdays')
        .select('*')
        .ilike('username', username.trim())
        .single();

    if (error || !data) {
        return { success: false, error: 'User not found' };
    }

    return { success: true, data };
}

export async function getStats(): Promise<{ count: number }> {
    const { count, error } = await supabase
        .from('birthdays')
        .select('*', { count: 'exact', head: true });

    if (error) {
        return { count: 0 };
    }

    return { count: count || 0 };
}

export async function getUserByUsername(username: string): Promise<Birthday | null> {
    const { data, error } = await supabase
        .from('birthdays')
        .select('*')
        .ilike('username', username.trim())
        .single();

    if (error || !data) {
        return null;
    }

    return data;
}
