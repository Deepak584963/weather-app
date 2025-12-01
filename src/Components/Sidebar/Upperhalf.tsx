import { AiOutlineSearch } from 'react-icons/ai';
import CloudyNight from '../../Assets/CloudyNight.png';
import { useSelector, useDispatch } from 'react-redux';
import ReduxState from '../../Interfaces/ReduxState';
import { useState } from 'react';
import { fetchData } from '../../Redux/Slices/ForecastSlice';
import { AppDispatch } from '../../Redux/store'; // Adjust the import path as needed

function Upperhalf() {
  const dispatch = useDispatch<AppDispatch>();
  const currentData = useSelector((state: ReduxState) => state.forecast.data.currentData);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSearch = () => {
    if (searchQuery.trim() !== '') {
      dispatch(fetchData(searchQuery));
      setSearchQuery(''); // Clear the input after search
    }
  };

  return (
    <div className="w-full p-8 flex flex-col justify-evenly items-center md:items-start">
      <div className="flex flex-col md:flex-row items-center w-full space-y-2 md:space-y-0 md:space-x-2">
        <input
          placeholder="Search city..."
          className="px-4 py-2 rounded-md bg-white text-black flex-grow"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className="p-2 text-white bg-sky-500 rounded-md"
          onClick={handleSearch}
        >
          <AiOutlineSearch />
        </button>
      </div>

      <div className="relative w-full mt-8" style={{ paddingTop: '56.25%' /* 16:9 aspect ratio */ }}>
        <img
          src={CloudyNight}
          alt="Cloudy Night"
          className="absolute  inset-0 w-full h-full object-center"
        />
      </div>

      <div className="flex flex-col mt-4 items-center md:items-start">
        <div className="text-4xl md:text-7xl text-black flex items-start">
          <div>{currentData.temp_c}</div>
          <div className="text-3xl md:text-5xl mt-1">°C</div>
        </div>
        <div className="text-black text-sm md:text-md">
          Friday, 09:34
        </div>
      </div>
    </div>
  );
}

export default Upperhalf;
