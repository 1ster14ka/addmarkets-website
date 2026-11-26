import Header from "../../components/Header/Header";
import Benefits from "../../components/sections/Benefits/Benefits";
import Hero from "../../components/sections/Hero/Hero";
import Services from "../../components/sections/Services/Services";

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Services />
      </main>
    </>
  );
};

export default Home;
