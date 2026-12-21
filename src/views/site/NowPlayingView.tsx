import { Flex, Heading, Section, TabNav } from "@radix-ui/themes";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { ImageGrid, Loading } from "../../components";
import { useTmdb } from "../../hooks";
import type { ImageCell } from "../../types";
import { getImageUrl } from "../../utils";

export const NowPlayingView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb(`/movie/now_playing`, {});

  /*const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));*/

  if (!data) {
    return <Loading />;
  }

  return (
    <Section size="1">
      <Flex direction="column" gap="5">
        <TabNav.Root>
          <TabNav.Link asChild active>
            <NavLink to="/movie/now_playing">Now Playing</NavLink>
          </TabNav.Link>
          <TabNav.Link asChild>
            <NavLink to="/movie/popular">Popular</NavLink>
          </TabNav.Link>
          <TabNav.Link asChild>
            <NavLink to="/movie/top_rated">Top Rated</NavLink>
          </TabNav.Link>
          <TabNav.Link asChild>
            <NavLink to="/movie/upcoming">Upcoming</NavLink>
          </TabNav.Link>
        </TabNav.Root>
      </Flex>
    </Section>
  );
};
