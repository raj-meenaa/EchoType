const SuggestionsBox = ({ suggestions, setText }) => {
  const applySuggestion = (suggestion) => {
    setText(prev => prev + ' ' + suggestion);
  };

  return (
    <div className="flex gap-2 flex-wrap mt-4">
      {suggestions.map((s, idx) => (
        <button
          key={idx}
          className="px-3 py-1 bg-blue-200 rounded hover:bg-blue-300"
          onClick={() => applySuggestion(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
};

export default SuggestionsBox;
