import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../../shared/api/client';
import { UserProfile, UpdateProfileInput } from '../types';

const USER_BASE = '/api/v1/users';

export const useProfile = () => {
    const queryClient = useQueryClient();


    const profileQuery = useQuery({
        queryKey: ['user-profile'],
        queryFn: async () => {
            const { data } = await apiClient.get<UserProfile>(`${USER_BASE}/me`);
            return data;
        },

        staleTime: 1000 * 60 * 5,
    });


    const updateMutation = useMutation({
        mutationFn: async (payload: UpdateProfileInput) => {
            const { data } = await apiClient.patch<UserProfile>(`${USER_BASE}/me`, payload);
            return data;
        },
        onSuccess: (updatedData) => {

            queryClient.setQueryData(['user-profile'], updatedData);

        },
    });

    return {
        profile: profileQuery.data,
        isLoading: profileQuery.isLoading,
        isError: profileQuery.isError,
        refetchProfile: profileQuery.refetch,
        updateProfile: updateMutation,
    };
};