import { Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";
import Details from "./pages/Details";


const App: React.FC = () => {
  return (
    <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/search" element={<Search />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/movie/:id" element={<Details />} />
    </Routes>
  );
};

export default App;
