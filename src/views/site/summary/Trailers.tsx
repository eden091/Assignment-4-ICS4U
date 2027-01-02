import { AspectRatio, Grid, ScrollArea, Section } from "@radix-ui/themes";
import { Loading } from "../../../components";
import { MOVIE_ENDPOINT } from "../../../constants";
import { useTmdb } from "../../../hooks";
import type { VideosResponse } from "../../../types";
import { useParams } from "react-router-dom";

export const Trailers = () => {
  const { id } = useParams();

  const { data } = useTmdb<VideosResponse>(`${MOVIE_ENDPOINT}/${id}/videos`, {});

  if (!data) {
    return <Loading />;
  }

  const trailerVideos = data.results.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );

  return (
    <ScrollArea type="auto" scrollbars="vertical">
      <Section size="1">
        <Grid columns="2" gap="3">
          {trailerVideos.map((video) => (
            <AspectRatio key={video.id} ratio={16 / 9}>
              <iframe
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                src={`https://www.youtube.com/embed/${video.key}`}
                title={video.name}
                style={{
                  border: "none",
                  borderRadius: "var(--radius-3)",
                  height: "100%",
                  width: "100%",
                }}
              />
            </AspectRatio>
          ))}
        </Grid>
      </Section>
    </ScrollArea>
  );
};
