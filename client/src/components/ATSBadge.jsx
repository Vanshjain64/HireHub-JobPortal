const ATSBadge = ({ score }) => {
  // Logic to determine color based on score
  const getColors = (s) => {
    if (s >= 80) return "bg-green-100 text-green-800 border-green-200";
    if (s >= 50) return "bg-yellow-100 text-yellow-800 border-yellow-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  return (
    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColors(score)}`}>
      <svg className="-ml-0.5 mr-1.5 h-2 w-2 fill-current" viewBox="0 0 8 8">
        <circle cx="4" cy="4" r="3" />
      </svg>
      {score}% Match
    </div>
  );
};

export default ATSBadge;