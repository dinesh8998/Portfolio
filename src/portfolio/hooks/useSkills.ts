// @ts-nocheck
import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { DEFAULT_SKILLS } from '../data/defaults';

export const useSkills = () => {
    const [skills, setSkills] = useState(isSupabaseConfigured ? [] : DEFAULT_SKILLS);
    const [loading, setLoading] = useState(isSupabaseConfigured);
    const [error, setError] = useState(null);

    const refetch = useCallback(async () => {
        if (!isSupabaseConfigured) {
            setSkills(DEFAULT_SKILLS);
            setLoading(false);
            return;
        }

        setLoading(true);
        const { data, error: fetchError } = await supabase
            .from('skills')
            .select('*')
            .order('sort_order', { ascending: true });

        if (fetchError) {
            setError(fetchError.message);
            setSkills(DEFAULT_SKILLS);
        } else {
            setError(null);
            setSkills(data && data.length > 0 ? data : DEFAULT_SKILLS);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { skills, loading, error, refetch };
};
