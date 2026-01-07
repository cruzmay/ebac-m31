import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import { Layout } from "./components";
import { Home, Song } from "./pages";
import GlobalStyles from "./Theme/globalStyles";
import Library from "./pages/Library/Library";

export default function App() {
  return (
    <>
      <GlobalStyles />
      <BrowserRouter>
          <Routes>
            <Route element={<Layout children={<Outlet />} />}>
              <Route index element={<Home />} />
              <Route path="/album/:id" element={<Song />} />
              <Route path="/library" element={<Library />} />
            </Route>
          </Routes>
      </BrowserRouter>
    </>
  )
}