import { GitHubLogoIcon, LinkedInLogoIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { Box, Container, Flex, Heading, SegmentedControl, TabNav, Text, TextField } from "@radix-ui/themes";
import { Link, NavLink, Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <Container size="4">
      <Flex direction="column" minHeight="100vh">
          <Flex direction="column" gap="3" p="5" width="100%" style={{ borderBottom: "1px solid var(--gray-6)" }}>
            <Flex justify="between" align="center">
              <Flex align="center" gap="6">
                <Heading size="6">TMDB Explorer</Heading>
                <TabNav.Root>
                  <TabNav.Link asChild active>
                    <NavLink to="/movie/now_playing">Movie</NavLink>
                  </TabNav.Link>
                  <TabNav.Link asChild>
                    <NavLink to="/tv/airing_today">TV</NavLink>
                  </TabNav.Link>
                  <TabNav.Link asChild>
                    <NavLink to="/trending/movie?interval=day">Trending</NavLink>
                  </TabNav.Link>
                  <TabNav.Link asChild>
                    <NavLink to="/genre/movie/action">Genre</NavLink>
                  </TabNav.Link>
                </TabNav.Root>
              </Flex>
              <Flex gap="2" align="center">
                <TextField.Root placeholder="Search...">
                  <TextField.Slot>
                    <MagnifyingGlassIcon width="20" height="20" />
                  </TextField.Slot>
                </TextField.Root>
                <SegmentedControl.Root defaultValue="movie">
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
