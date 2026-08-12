import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

/** Fetch the current chef/vendor's kitchen profile and expose helpers. */
export function useMyVendor(enabled = true) {
  const query = useQuery({
    queryKey: ["my-vendor"],
    queryFn: () => api.getMyVendor(),
    enabled,
    retry: false,
  });

  return {
    vendor: query.data,
    hasVendor: !!query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
