import { BsDropletFill } from "react-icons/bs";
import { AiFillCloud } from "react-icons/ai";
import { MdLocationPin } from "react-icons/md";
import { useSelector } from "react-redux";
import ReduxState from "../../Interfaces/ReduxState";

function Lowerhalf() {
  const currentData = useSelector((state: ReduxState) => state.forecast.data.currentData);
  const location = useSelector((state: ReduxState) => state.forecast.data.location);

  return (
    <div className="w-full p-4 flex flex-col justify-between">
      <div className="flex flex-col space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <AiFillCloud />
          <span>{currentData.condition}</span>
        </div>
        <div className="flex items-center gap-2">
          <BsDropletFill />
          <span>Perc - {currentData.chance_of_rain}%</span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <MdLocationPin />
        <span>{location.region}, {location.name}, {location.country}</span>
      </div>
    </div>
  );
}

export default Lowerhalf;
