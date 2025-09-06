import { GAMING_LIBRARY_DATA } from "../../data";
import Button from "../../ui/Button";


const GamingLibrary = () => {
  return (
    <div className="bg-primaryBg p-6 md:p-8 rounded-3xl relative max-w-full overflow-x-auto">
      <p className="mb-8 text-secondaryText text-2xl md:text-3xl font-bold">
        <span className="text-primaryText underline">Your Gaming</span> Library
      </p>

      {GAMING_LIBRARY_DATA.map((item, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-4 gap-4 md:gap-0"
        >
          <img
            className="rounded-3xl w-full max-w-xs md:max-w-[150px] object-cover"
            src={item.imgUrl}
            alt={item.gameName}
          />

          <div className="flex flex-col gap-y-1 md:w-1/6 min-w-[110px]">
            <span className="text-primaryText font-bold">{item.gameName}</span>
            <span className="text-thirdText">{item.gameType}</span>
          </div>

          <div className="flex flex-col gap-y-1 md:w-1/6 min-w-[110px]">
            <span className="text-primaryText font-bold">Date Added</span>
            <span className="text-thirdText">{item.dataAdded}</span>
          </div>

          <div className="flex flex-col gap-y-1 md:w-1/6 min-w-[110px]">
            <span className="text-primaryText font-bold">Hours Played</span>
            <span className="text-thirdText">{item.hoursPlayed}</span>
          </div>

          <div className="flex flex-col gap-y-1 md:w-1/6 min-w-[130px]">
            <span className="text-primaryText font-bold">Currently</span>
            <span className="text-thirdText">
              {item.isDownload ? "Downloaded" : "Not Downloaded"}
            </span>
          </div>

          <Button
            className={`md:w-auto w-full ${
              item.isDownload
                ? "cursor-not-allowed border-none hover:bg-transparent text-gray-600"
                : ""
            }`}
            variant="secondary"
          >
            {item.isDownload ? "Downloaded" : "Download"}
          </Button>
        </div>
      ))}

      <Button
        className="absolute left-1/2 transform -translate-x-1/2 top-full translate-y-[-50%] px-8 py-3"
        variant="primary"
      >
        View Your Library
      </Button>
    </div>
  );
};

export default GamingLibrary;
