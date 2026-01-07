import axios, { type AxiosResponse } from "axios";
import { useEffect, useState } from "react";


interface UseAxiosProps<I> {
    url: string;
    search?: string | null;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: I | undefined;
    headers?: Record<string, string> | null;
    params?: { [key: string]: string };
    debounce?: number;
}


interface UseAxiosReturn<T> {
    data: T | null;
    error: any;
    loading: boolean;
}


export function useAxios<T, I>({search, method = 'GET', url, params}: UseAxiosProps<I>): UseAxiosReturn<T> {
    
    const [data, setData] = useState<any | null>(null);
const [error, setError] = useState<any | null>(null);
const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
    if(search) {
    const timeout = setTimeout(() => {
        setLoading(true);
        axios({ url, method, params }).then((response: AxiosResponse<T>) => {
            setData(response.data);
        }).catch((error: Error) => {
            setError(error);
        }).finally(() => {
            setLoading(false);
        }); 
        }, 1000);

        return () => clearTimeout(timeout);
    }
    }, [search]);

    return { data, error, loading };

}