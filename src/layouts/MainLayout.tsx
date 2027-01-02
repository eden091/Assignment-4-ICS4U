import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Box, Container, Flex, Heading, SegmentedControl, Text, TextField } from "@radix-ui/themes";
import { Link, NavLink, Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <Container size="4">
      <Flex direction="column" minHeight="100vh">
        <Flex direction="column" gap="3" p="5" style={{ borderBottom: "1px solid var(--gray-6)", width: "100%" }}>
          <Flex align="center" gap="4" justify="between" wrap="wrap">
            <Flex align="center" gap="6">
              <Flex align="center" gap="6">
                <Heading as="h1" size="6">
                  TMDB Explorer
                </Heading>
                <Flex
                  align="center"
                  gap="4"
                  style={{
                    borderBottom: "1px solid var(--gray-6)",
                  }}
                >
                  <NavLink
                    style={({ isActive }) => ({
                      borderBottom: isActive ? "2px solid var(--accent-9)" : "2px solid transparent",
                      color: isActive ? "var(--gray-12)" : "var(--gray-11)",
                      fontSize: "var(--font-size-2)",
                      marginBottom: "-1px",
                      padding: "8px 12px",
                      textDecoration: "none",
                    })}
                    to="/movie/category/now_playing"
                  >
                    Movie
                  </NavLink>
                  <NavLink
                    style={({ isActive }) => ({
                      borderBottom: isActive ? "2px solid var(--accent-9)" : "2px solid transparent",
                      color: isActive ? "var(--gray-12)" : "var(--gray-11)",
                      fontSize: "var(--font-size-2)",
                      marginBottom: "-1px",
                      padding: "8px 12px",
                      textDecoration: "none",
                    })}
                    to="/tv/category/airing_today"
                  >
                    TV
                  </NavLink>
                  <NavLink
                    style={({ isActive }) => ({
                      borderBottom: isActive ? "2px solid var(--accent-9)" : "2px solid transparent",
                      color: isActive ? "var(--gray-12)" : "var(--gray-11)",
                      fontSize: "var(--font-size-2)",
                      marginBottom: "-1px",
                      padding: "8px 12px",
                      textDecoration: "none",
                    })}
                    to="/trending/movie?interval=day"
                  >
                    Trending
                  </NavLink>
                  <NavLink
                    style={({ isActive }) => ({
                      borderBottom: isActive ? "2px solid var(--accent-9)" : "2px solid transparent",
                      color: isActive ? "var(--gray-12)" : "var(--gray-11)",
                      fontSize: "var(--font-size-2)",
                      marginBottom: "-1px",
                      padding: "8px 12px",
                      textDecoration: "none",
                    })}
                    to="/genre/movie/action"
                  >
                    Genre
                  </NavLink>
                </Flex>
              </Flex>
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
