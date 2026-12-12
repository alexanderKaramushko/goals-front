import { useInfiniteQuery } from '@tanstack/react-query';

import { goalsServiceApiClient } from 'shared/libs/api-client';

import type { TargetsResponseDto } from '../api-types';

const configuredPageSize = Number(import.meta.env.VITE_GOALS_PAGE_SIZE);
const PAGE_SIZE =
  Number.isInteger(configuredPageSize) && configuredPageSize > 0 ? configuredPageSize : 5;

export function useGetOwnTargets() {
  const targetsQuery = useInfiniteQuery({
    getNextPageParam: (lastPage: TargetsResponseDto) =>
      lastPage.pageInfo.hasNextPage ? (lastPage.pageInfo.cursor ?? undefined) : undefined,
    initialPageParam: undefined as string | undefined,
    queryFn: async ({ pageParam }) => {
      const response = await goalsServiceApiClient.get<TargetsResponseDto>('/targets/get-all-own', {
        params: { cursor: pageParam, limit: PAGE_SIZE },
      });

      return response.data;
    },
    queryKey: ['targets', 'infinite', PAGE_SIZE],
    refetchOnMount: false,
    refetchOnWindowFocus: false
  });

  return {
    data: targetsQuery.data?.pages.flatMap((page) => page.pages) ?? [],
    hasNextPage: targetsQuery.hasNextPage,
    isFetching: targetsQuery.isFetching,
    isFetchingNextPage: targetsQuery.isFetchingNextPage,
    loading: targetsQuery.isLoading,
    loadMore: () => {
      if (targetsQuery.hasNextPage && !targetsQuery.isFetching) {
        return targetsQuery.fetchNextPage({ cancelRefetch: false });
      }
    },
    loadMoreError: targetsQuery.isFetchNextPageError,
    refetch: () => targetsQuery.refetch(),
  };
}
