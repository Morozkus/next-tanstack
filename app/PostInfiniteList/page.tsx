import PostList from "@/src/modules/Post/components/PostList";
import { prefetchInfinitePosts } from "@/src/modules/Post/hooks/usePosts";
import { postClient } from "@/src/shared/api/PostClient";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

const page = async () => {
  const queryClient = new QueryClient();

  await prefetchInfinitePosts(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostList />;
    </HydrationBoundary>
  );
};

export default page;
