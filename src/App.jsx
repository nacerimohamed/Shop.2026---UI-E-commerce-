import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";


function App() {
  const path = window.location.pathname;

  return (
    <>
      <Navbar />
      {path === "/projects" ? <Projects /> :
       <Home />}
      <Footer />
    </>
  );
}

export default App;
