import { MainLayout } from "@ics4u-assignment-04/layouts";
import { ErrorView, HomeView } from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";
import { NowPlayingView } from "./views/site/NowPlayingView";
import { Credits } from "./views/site/summary/Credits";
import { Summary } from "./views/site/summary/Summary";
import { SummaryLayout } from "./layouts/SummaryLayout";
import { Trailers } from "./views/site/summary/Trailers";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<NowPlayingView />} path="/movie/now_playing" />
        <Route element={<SummaryLayout />}>
          <Route element={<Summary />} path="/movie/:id/summary" />
          <Route element={<Credits />} path="/movie/:id/credits" />
          <Route element={<Trailers />} path="/movie/:id/trailers" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
