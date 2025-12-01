
import HighLightRow from "./HighlightRow";
import TopRow from "./TopRow";
import WeekRow from "./WeekRow";

function MainData() {
  return (
    <div className="flex flex-col items-center bg-gray-100 rounded-br-3xl rounded-tr-3xl p-4 md:p-6 w-full md:w-9/12 overflow-y-auto">
      <TopRow />
      <WeekRow />
      <div className="font-semibold text-xl md:text-2xl mt-6 w-full px-4 md:px-12">
        Today's Highlights
      </div>
      <HighLightRow />
    </div>
  );
}

export default MainData;
