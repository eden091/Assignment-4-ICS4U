import { Flex, Section, TabNav } from "@radix-ui/themes";
import { useNavigate, NavLink } from "react-router-dom";
import { ImageGrid, Loading } from "../../components";
import { MOVIE_ENDPOINT } from "../../constants";
import { useTmdb } from "../../hooks";
import type { ImageCell, ListsResponse } from "../../types";
import { getImageUrl } from "../../utils";

const params = {};

export const NowPlayingView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb<ListsResponse>(`${MOVIE_ENDPOINT}/now_playing`, params);

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  const handleClick = (image: ImageCell) => {
    navigate(`/movie/${image.id}/summary`);
  };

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

        <ImageGrid images={gridData} onClick={handleClick} />
      </Flex>
    </Section>
  );
};
