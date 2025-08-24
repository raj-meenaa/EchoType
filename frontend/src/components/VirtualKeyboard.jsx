const keys = [
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['z','x','c','v','b','n','m'],
  ['Space','Backspace']
];

const VirtualKeyboard = ({ updateText, currentText }) => {
  const handleKeyClick = (key) => {
    let newText = currentText;

    if (key === 'Space') {
      newText += ' ';
    } else if (key === 'Backspace') {
      newText = newText.slice(0, -1);
    } else {
      newText += key;
    }

    updateText(newText);
  };

  return (
    <div className="mt-4 space-y-2">
      {keys.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center space-x-2">
          {row.map((key) => (
            <button
              key={key}
              onClick={() => handleKeyClick(key)}
              className="px-4 py-2 bg-gray-200 rounded shadow"
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
