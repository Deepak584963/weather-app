import Lowerhalf from "./Lowerhalf";
import Upperhalf from "./Upperhalf";


function Sidebar() {
  return (
    <div className="overflow-y-auto basis-full md:basis-1/3 flex flex-col items-center justify-center text-black rounded-lg md:rounded-tl-3xl md:rounded-bl-3xl bg-white bg-opacity-80">
      <Upperhalf />
      <div className="w-full h-px bg-gray-200 mt-4"></div>
      <Lowerhalf />
    </div>
  );
}

export default Sidebar;
