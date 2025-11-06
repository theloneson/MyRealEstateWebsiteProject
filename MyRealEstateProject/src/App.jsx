
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Testmonials from "./components/Testmonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <div className="w-full">
      <ToastContainer position="top-right" />
      <Header />
      <main>
        <About />
        <Projects />
        <Testmonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
