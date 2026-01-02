import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, TAX_API_URL, COUNTRY_API_URL } from '../api/api';

export interface TaxRecord {
    id: string;
    name: string;
    country: string;
    gender: string;
    entity: string;
    requestDate: string;
    date?: string;
    createdAt?: string;
    status?: string;
    [key: string]: any;
}

export interface Country {
    id: string;
    name: string;
    [key: string]: any;
}

export const useTaxes = () => {
    return useQuery<TaxRecord[]>({
        queryKey: ['taxes'],
        queryFn: async () => {
            const response = await api.get(TAX_API_URL);
            return response.data;
        },
    });
};

export const useCountries = () => {
    return useQuery<Country[]>({
        queryKey: ['countries'],
        queryFn: async () => {
            const response = await api.get(COUNTRY_API_URL);
            return response.data;
        },
    });
};

export const useUpdateTax = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (updatedTax: Partial<TaxRecord> & { id: string }) => {
            const { id, ...data } = updatedTax;
            const response = await api.put(`${TAX_API_URL}/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['taxes'] });
        },
    });
};
