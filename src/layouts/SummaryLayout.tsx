import { Dialog, Flex, Grid, Heading, Inset, TabNav } from "@radix-ui/themes";
import { NavLink, Outlet } from "react-router-dom";
import { Loading } from "../components";
import { MOVIE_ENDPOINT } from "../constants";
import { useTmdb } from "../hooks";
import type { MediaResponse } from "../types";
import { useParams } from "react-router-dom";

const params = {};

export const SummaryLayout = () => {
  const { id } = useParams();

  const { data } = useTmdb<MediaResponse>(`${MOVIE_ENDPOINT}/${id}`, params);

  if (!data) {
    return <Loading />;
  }

  return (
    <Dialog.Root open={true}>
      <Dialog.Content
        maxWidth="800px"
        style={{
          maxHeight: "60vh",
          padding: 0,
          overflowX: "hidden",
        }}
      >
        <Flex direction="column" width="100%">
          <Inset side="top" clip="padding-box">
            <img
              alt={data.title}
              src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}
              style={{
                display: "block",
                height: "200px",
                objectFit: "cover",
                width: "100%",
              }}
            />
          </Inset>
          <Grid columns="200px 1fr" gap="5" p="4">
            <img
              alt={data.title}
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              style={{
                borderRadius: "var(--radius-3)",
                height: "300px",
                objectFit: "cover",
                width: "200px",
              }}
            />
            <Flex direction="column" gap="3" style={{ minWidth: 0, overflowX: "hidden" }}>
              <Heading size="7">{data.title}</Heading>
              <Heading size="3" color="accent">
                {data.tagline}
              </Heading>
              <TabNav.Root>
                <TabNav.Link asChild active>
                  <NavLink to={`/movie/${id}/summary`}>Summary</NavLink>
                </TabNav.Link>
                <TabNav.Link asChild>
                  <NavLink to={`/movie/${id}/credits`}>Credits</NavLink>
                </TabNav.Link>
                <TabNav.Link asChild>
                  <NavLink to={`/movie/${id}/trailers`}>Trailers</NavLink>
                </TabNav.Link>
                <TabNav.Link asChild>
                  <NavLink to={`/movie/${id}/reviews`}>Reviews</NavLink>
                </TabNav.Link>
              </TabNav.Root>
              <main>
                <Outlet />
              </main>
            </Flex>
          </Grid>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
};
