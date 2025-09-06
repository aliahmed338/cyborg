import feature_l from "../../assets/feature-left.jpg";
import feature_r from "../../assets/feature-right.jpg";

const DetailsHeader = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between lg:h-80 gap-10 mb-12">
      <img className="rounded-3xl" src={feature_l} alt="fortnite" />
      <img className="rounded-3xl w-full" src={feature_r} alt="fortnite" />
    </div>
  );
};

export default DetailsHeader;
