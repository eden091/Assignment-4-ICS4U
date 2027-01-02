import { Box, Flex, Grid, Heading, Text } from "@radix-ui/themes";
import { Loading } from "../../../components";
import { MOVIE_ENDPOINT } from "../../../constants";
import { useTmdb } from "../../../hooks";
import type { CreditsResponse } from "../../../types";
import { useParams } from "react-router-dom";
import { getImageUrl } from "@ics4u-assignment-04/utils";

const params = {};

export const Credits = () => {
  const { id } = useParams();

  const { data } = useTmdb<CreditsResponse>(`${MOVIE_ENDPOINT}/${id}/credits`, params);

  if (!data) {
    return <Loading />;
  }

  return (
    <Grid columns="3" gap="5">
      {data.cast.map((actor) => (
        <Box
          key={actor.id}
          style={{
            backgroundColor: "var(--gray-3)",
            borderRadius: "var(--radius-3)",
            overflow: "hidden",
          }}
        >
          <Flex direction="column">
            <img
              alt={actor.name}
              src={getImageUrl(actor.profile_path)}
              style={{
                display: "block",
                height: "300px",
                objectFit: "cover",
                width: "100%",
              }}
            />
            <Flex direction="column" p="3">
              <Heading size="3" align="center">
                {actor.name}
              </Heading>
              <Text size="3" weight="bold" align="center" color="accent">
                {actor.character}
              </Text>
            </Flex>
          </Flex>
        </Box>
      ))}
    </Grid>
  );
};
