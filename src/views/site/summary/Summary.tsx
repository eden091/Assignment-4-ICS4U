import { Callout, Dialog, Flex, Grid, Heading, Inset, ScrollArea, Section, TabNav, Text } from "@radix-ui/themes";
import { NavLink } from "react-router-dom";
import { Loading } from "../../../components";
import { MOVIE_ENDPOINT } from "../../../constants";
import { useTmdb } from "../../../hooks";
import type { MediaResponse } from "../../../types";
import { useParams } from "react-router-dom";

const params = {};

export const Summary = () => {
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
              <ScrollArea style={{ height: "400px" }}>
                <Section size="1">
                  <Flex direction="column" gap="3">
                    <Text size="3" style={{ lineHeight: 1.6 }}>
                      {data.overview}
                    </Text>
                    <Grid columns="2" gap="4" pt="2">
                      <Callout.Root>
                        <Callout.Text>
                          <Flex direction="column" gap="1">
                            <Text size="1" weight="medium" color="gray">
                              Release
                            </Text>
                            <Text size="2" weight="bold">
                              {data.release_date}
                            </Text>
                          </Flex>
                        </Callout.Text>
                      </Callout.Root>
                      <Callout.Root>
                        <Callout.Text>
                          <Flex direction="column" gap="1">
                            <Text size="1" weight="medium" color="gray">
                              Runtime
                            </Text>
                            <Text size="2" weight="bold">
                              {data.runtime} min
                            </Text>
                          </Flex>
                        </Callout.Text>
                      </Callout.Root>
                      <Callout.Root>
                        <Callout.Text>
                          <Flex direction="column" gap="1">
                            <Text size="1" weight="medium" color="gray">
                              Genres
                            </Text>
                            <Text size="2" weight="bold">
                              {data.genres.map((genre) => genre.name).join(", ")}
                            </Text>
                          </Flex>
                        </Callout.Text>
                      </Callout.Root>
                      <Callout.Root>
                        <Callout.Text>
                          <Flex direction="column" gap="1">
                            <Text size="1" weight="medium" color="gray">
                              Rating
                            </Text>
                            <Text size="2" weight="bold">
                              {Math.round(data.vote_average * 10)}%
                            </Text>
                          </Flex>
                        </Callout.Text>
                      </Callout.Root>
                    </Grid>
                  </Flex>
                </Section>
              </ScrollArea>
            </Flex>
          </Grid>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
};
