import DetailsHeader from "../../components/details_sections/DetailsHeader";
import GameDetails from "../../components/details_sections/GameDetails";
import RelatedGame from "../../components/details_sections/RelatedGame";

const Details = () => {
  return (
    <div className="bg-secondaryBg p-7 md:p-14 rounded-[28px] mb-8">
      <DetailsHeader />
      <GameDetails />
      <RelatedGame />
    </div>
  );
};

export default Details;
