function HighlightCard({ footer, data, title }: { footer: string, data: string, title: string }) {
    return (
      <div className="flex flex-col justify-between items-center border bg-white rounded-3xl p-4 h-48 w-40 md:w-52">
        <div className="text-lg font-semibold text-gray-500">{title}</div>
        <div className="text-3xl font-semibold">{data}</div>
        <div className="text-sm text-gray-400">{footer}</div>
      </div>
    );
  }
  
  export default HighlightCard;
  