import { MainLayout } from "@ics4u-assignment-04/layouts";
import { ErrorView, HomeView } from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";
import { NowPlayingView } from "./views/site/NowPlayingView";
import { Summary } from "./views/site/summary/Summary";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<NowPlayingView />} path="/movie/now_playing" />
        <Route element={<Summary />} path="/movie/:id/summary" />
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
