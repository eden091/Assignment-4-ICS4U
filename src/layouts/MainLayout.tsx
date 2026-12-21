import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Box, Container, Flex, Heading, SegmentedControl, TabNav, Text, TextField } from "@radix-ui/themes";
import { Link, Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <Container size="4">
      <Flex direction="column" minHeight="100vh">
        <Flex direction="column" gap="3" p="5" style={{ borderBottom: "1px solid var(--gray-6)", width: "100%" }}>
          <Flex align="center" gap="4" justify="between" wrap="wrap">
            <Flex align="center" gap="6">
              <Heading as="h1" size="6">
                TMDB Explorer
              </Heading>
              <TabNav.Root aria-label="Main">
                <TabNav.Link active href="#/movie/now_playing">
                  Movie
                </TabNav.Link>
                <TabNav.Link href="#/tv/airing_today">TV</TabNav.Link>
                <TabNav.Link href="#/trending/movie?interval=day">Trending</TabNav.Link>
                <TabNav.Link href="#/genre/movie/action">Genre</TabNav.Link>
              </TabNav.Root>
            </Flex>
            <Flex align="center" gap="2">
              <TextField.Root placeholder="Search..." radius="full" size="2" spellCheck={false} variant="surface">
                <TextField.Slot>
                  <svg
                    fill="none"
                    height="20"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </TextField.Slot>
              </TextField.Root>
              <SegmentedControl.Root size="2" variant="surface">
                <SegmentedControl.Item value="movie">Movie</SegmentedControl.Item>
                <SegmentedControl.Item value="tv">TV</SegmentedControl.Item>
                <SegmentedControl.Item value="person">Person</SegmentedControl.Item>
              </SegmentedControl.Root>
            </Flex>
          </Flex>
        </Flex>
        <Box asChild flexGrow="1">
          <main>
            <Outlet />
          </main>
        </Box>
        <Box p="5" style={{ borderTop: "1px solid var(--gray-6)" }} width="100%">
          <Flex align="center" justify="between">
            <Text color="gray" size="2">
              Built with React, Vite, Radix UI and React Router
            </Text>
            <Flex align="center" gap="4">
              <Link color="indigo" href="https://github.com/eden091/Assignment-4-ICS4U" rel="noreferrer" target="_blank" underline="auto">
                <Flex align="center" gap="2">
                  <GitHubLogoIcon height="25" width="25" />
                  GitHub
                </Flex>
              </Link>
              <Link color="indigo" href="https://github.com/eden091/Assignment-4-ICS4U" rel="noreferrer" target="_blank" underline="auto">
                <Flex align="center" gap="2">
                  <LinkedInLogoIcon height="25" width="25" />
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
