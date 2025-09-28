import About from "./components/About";
import Contact from "./components/Contact";
import Features from "./components/Feature";
import Footer from "./components/Footer";
import Gallery from "./components/Gallary";
import Hero from "./components/Hero";
import Navbar from "./components/Navigation";

const App = () => {
  return <main className="relative min-h-screen w-screen overflow-x-hidden">
   <Navbar />
      <div id="home">
        <Hero />
      </div>
  

    <About/>
    <Features/>
    <Gallery/>
    <Contact/>
    <Footer/>
  </main>;
};

export default App;
