// @ts-nocheck
import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { DEFAULT_PROJECTS } from '../data/defaults';

export const useProjects = () => {
    const [projects, setProjects] = useState(isSupabaseConfigured ? [] : DEFAULT_PROJECTS);
    const [loading, setLoading] = useState(isSupabaseConfigured);
    const [error, setError] = useState(null);

    const refetch = useCallback(async () => {
        if (!isSupabaseConfigured) {
            setProjects(DEFAULT_PROJECTS);
            setLoading(false);
            return;
        }

        setLoading(true);
        const { data, error: fetchError } = await supabase
            .from('projects')
            .select('*')
            .order('sort_order', { ascending: true });

        if (fetchError) {
            setError(fetchError.message);
            setProjects(DEFAULT_PROJECTS);
        } else {
            setError(null);
            setProjects(data && data.length > 0 ? data : DEFAULT_PROJECTS);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { projects, loading, error, refetch };
};
