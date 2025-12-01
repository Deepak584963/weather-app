function TempCard({ temperature, image, title }: { temperature: string, image: string, title: string }) {
    return (
      <div className="flex flex-col items-center border bg-white rounded-3xl p-4 h-40 w-28 md:w-32">
        <div className="text-lg font-semibold">{title}</div>
        <div className="h-1/2 flex items-center justify-center">
          <img src={image} alt={title} className="h-full object-cover" />
        </div>
        <div className="text-lg font-semibold">{temperature}°C</div>
      </div>
    );
  }
  
  export default TempCard;
  