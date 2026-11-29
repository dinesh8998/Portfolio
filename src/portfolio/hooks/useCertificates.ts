// @ts-nocheck
import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { DEFAULT_CERTIFICATES } from '../data/defaults';

export const useCertificates = () => {
    const [certificates, setCertificates] = useState(isSupabaseConfigured ? [] : DEFAULT_CERTIFICATES);
    const [loading, setLoading] = useState(isSupabaseConfigured);
    const [error, setError] = useState(null);

    const refetch = useCallback(async () => {
        if (!isSupabaseConfigured) {
            setCertificates(DEFAULT_CERTIFICATES);
            setLoading(false);
            return;
        }

        setLoading(true);
        const { data, error: fetchError } = await supabase
            .from('certificates')
            .select('*')
            .order('sort_order', { ascending: true });

        if (fetchError) {
            setError(fetchError.message);
            setCertificates(DEFAULT_CERTIFICATES);
        } else {
            setError(null);
            setCertificates(data && data.length > 0 ? data : DEFAULT_CERTIFICATES);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { certificates, loading, error, refetch };
};
