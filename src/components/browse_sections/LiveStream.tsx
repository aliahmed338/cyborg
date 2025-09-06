import { LIVE_STREAM } from "../../data";
import LiveStreamBox from "./LiveStreamBox";

const LiveStream = () => {
  return (
    <div className="bg-primaryBg p-8 rounded-3xl relative mb-14 w-fit">
      <p className="mb-8 text-secondaryText text-[34px] font-bold">
        <span className="text-primaryText underline">Most Popular</span> Live
        Stream
      </p>
      <div className="flex flex-col lg:flex-row flex-wrap justify-center items-center md:justify-between  gap-6">
        {LIVE_STREAM.map((item) => (
          <LiveStreamBox
            key={item.streamerName}
            description={item.streamCaption}
            imageUrl={item.imageUrl}
            streamerImage={item.streamerPicture}
            streamerName={item.streamerName}
          />
        ))}
      </div>
    </div>
  );
};

export default LiveStream;
