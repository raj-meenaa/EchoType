const SuggestionsList = ({ suggestions }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <ul className="mt-2 p-2 border rounded bg-white shadow-md max-w-xl">
      {suggestions.map((s, idx) => (
        <li key={idx} className="py-1 px-2 hover:bg-gray-100 cursor-pointer">
          {s}
        </li>
      ))}
    </ul>
  );
};

export default SuggestionsList;
