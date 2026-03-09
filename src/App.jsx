import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import GameDetail from "./pages/GameDetails";
 
// import Play from "./pages/Play";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
           
           {/* <Route path="/play" element={<Play />} /> */}
             <Route path="/game/:name" element={<GameDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;