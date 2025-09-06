import { FEATURED_GAME_BOX } from "../../data";
import FeaturedGamesBox from "./FeaturedGamesBox";

const FeaturedGames = () => {
  return (
    <div className="bg-primaryBg p-8 rounded-3xl w-full relative mb-14 lg:w-fit">
      <p className="mb-8 text-secondaryText text-[34px] font-bold">
        <span className="text-primaryText underline">Featured </span> Games
      </p>
      <div className="flex flex-col items-center lg:flex-row  gap-6">
        {FEATURED_GAME_BOX.map((item) => (
          <FeaturedGamesBox imageUrl={item.imageUrl} name={item.gameName} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedGames;
