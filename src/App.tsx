import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import CompetitionsEvents from "./components/sections/CompetitionsEvents";
import UserJourney from "./components/sections/UserJourney";
import WhatIsBotLeague from "./components/sections/WhatIsBotLeague";
import Categories from "./components/sections/Categories";
import CompetitionDisciplines from "./components/sections/CompetitionDisciplines";
import WhyRegister from "./components/sections/WhyRegister";
import JoinEcosystem from "./components/sections/JoinEcosystem";
import Sponsors from "./components/sections/Sponsors";

function App() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />
      <main>
        <Hero />
        <CompetitionsEvents />
        <UserJourney />
        <WhatIsBotLeague />
        <Categories />
        <CompetitionDisciplines />
        <WhyRegister />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </div>
  );
}

export default App;
