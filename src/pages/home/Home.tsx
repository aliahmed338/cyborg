import GamingLibrary from "../../components/home_sections/GamingLibrary";
import Header from "../../components/home_sections/Header";
import Popular from "../../components/home_sections/Popular";


const Home = () => {
  return (
    <div className="bg-secondaryBg p-7 md:p-14 rounded-[28px] mb-8">
      <Header />
      <Popular />
      <GamingLibrary />
    </div>
  );
};

export default Home;
