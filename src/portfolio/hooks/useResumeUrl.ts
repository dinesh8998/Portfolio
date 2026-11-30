// @ts-nocheck
import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const RESUME_PATH = 'resume.pdf';

export const useResumeUrl = () => {
    const [url, setUrl] = useState('/resume.pdf');
    const [loading, setLoading] = useState(isSupabaseConfigured);

    const refetch = useCallback(async () => {
        if (!isSupabaseConfigured) {
            setLoading(false);
            return;
        }

        setLoading(true);
        const { data } = await supabase.storage.from('resume').list('', { search: RESUME_PATH });
        const exists = data?.some((f) => f.name === RESUME_PATH);

        if (exists) {
            const { data: pub } = supabase.storage.from('resume').getPublicUrl(RESUME_PATH);
            setUrl(`${pub.publicUrl}?t=${Date.now()}`);
        } else {
            setUrl('/resume.pdf');
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { url, loading, refetch };
};

export const RESUME_STORAGE_PATH = RESUME_PATH;
