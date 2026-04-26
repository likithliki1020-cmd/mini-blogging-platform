import {
  defaultShouldDehydrateQuery,
  QueryClient,
} from "@tanstack/react-query";
import SuperJSON from "superjson";

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime : 30 * 1000,
        gcTime    : 5 * 60 * 1000,
        retry     : (failureCount, error) => {
          // Don't retry on 4xx errors
          if (error instanceof Error && "data" in error) {
            const code = (error as any).data?.httpStatus as number | undefined;
            if (code && code >= 400 && code < 500) return false;
          }
          return failureCount < 2;
        },
      },
      dehydrate: {
        serializeData       : SuperJSON.serialize,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
      hydrate: {
        deserializeData: SuperJSON.deserialize,
      },
    },
  });