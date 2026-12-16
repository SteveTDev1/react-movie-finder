import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home";
import MovieDetails from "./components/ui/MovieDetails";
import Layout from "./components/ui/Layout";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/:id" element={<MovieDetails />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
