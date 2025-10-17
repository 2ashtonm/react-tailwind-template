import { BrowserRouter, Routes, Route } from "react-router";
import HomeView from "./Views/HomeView";
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<HomeView />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
