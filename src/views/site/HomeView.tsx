import { Avatar, Box, Button, Container, Flex, Grid, Heading, Text, Link } from "@radix-ui/themes";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { useTmdb } from "../../hooks";
import { ImageGrid } from "../../components";
import type { ImageCell, ListsResponse } from "../../types";
import { useNavigate } from "react-router-dom";
import { getImageUrl } from "../../utils";
import { MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants";

const params = {};

export const HomeView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb<ListsResponse>(`${MOVIE_ENDPOINT}/now_playing`, params);
  

  const gridData: ImageCell[] = (data?.results ?? []).slice(0, 4).map((result) => ({
      id: result.id,
      imageUrl: getImageUrl(result.poster_path),
    }));

  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh">
        <Flex direction="column" flexGrow="1" justify="center">
          <Flex align="center" direction="column" gap="5" p="4">
            <Flex gap="5">
              <Avatar
                fallback={
                  <svg
                    fill="none"
                    height="60"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="60"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect height="18" rx="2" width="18" x="3" y="3" />
                    <path d="M7 3v18" />
                    <path d="M3 7.5h4" />
                    <path d="M3 12h18" />
                    <path d="M3 16.5h4" />
                    <path d="M17 3v18" />
                    <path d="M17 7.5h4" />
                    <path d="M17 16.5h4" />
                  </svg>
                }
                radius="full"
                size="8"
                variant="soft"
              />
              <Avatar
                fallback={
                  <svg
                    fill="none"
                    height="60"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                    width="60"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M7 21h10"></path>
                    <rect height="14" rx="2" width="20" x="2" y="3"></rect>
                  </svg>
                }
                radius="full"
                size="8"
                variant="soft"
              ></Avatar>
              <Avatar
                fallback={
                  <svg
                    fill="none"
                    height="60"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                    width="60"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M18 21a8 8 0 0 0-16 0"></path>
                    <circle cx="10" cy="8" r="5"></circle>
                    <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"></path>
                  </svg>
                }
                radius="full"
                size="8"
                variant="soft"
              ></Avatar>
            </Flex>
            <Heading align="center" size="9">
              TMDB Explorer
            </Heading>
            <Button color="indigo" size="3" variant="solid" onClick={() => navigate(`/movie/now_playing`)}>
              Enter
            </Button>
            <ImageGrid images={gridData} columns='4' />
          </Flex>
        </Flex>
        <Box p="5" width="100%" style={{ borderTop: "1px solid var(--gray-6)" }}>
          <Flex align="center" justify="between">
            <Text size="2" color="gray">
              Built with React, Vite, Radix UI and React Router
            </Text>
            <Flex align="center" gap="4">
              <Link href="https://github.com/eden091/Assignment-4-ICS4U" target="_blank" rel="noreferrer" underline="auto" color="indigo">
                <Flex align="center" gap="2">
                  <GitHubLogoIcon width="25" height="25" />
                  GitHub
                </Flex>
              </Link>
              <Link href="https://github.com/eden091/Assignment-4-ICS4U" target="_blank" rel="noreferrer" underline="auto" color="indigo">
                <Flex align="center" gap="2">
                  <LinkedInLogoIcon width="25" height="25" />
                  LinkedIn
                </Flex>
              </Link>
            </Flex>
          </Flex>
        </Box>
      </Flex>
    </Container>
  );
};
