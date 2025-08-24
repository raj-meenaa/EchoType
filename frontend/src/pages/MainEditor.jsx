import { useState, useRef } from 'react';
import TextInputArea from '../components/TextInputArea';
import MicButton from '../components/MicButton';
import SuggestionsBox from '../components/SuggestionsBox';
import VirtualKeyboard from '../components/VirtualKeyboard';

const MainEditor = () => {
  const [text, setText] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const textAreaRef = useRef(null);
  const updateText = (newText) => {
    setText(newText);
    if (textAreaRef.current) {
      textAreaRef.current.handleExternalChange(newText);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      
      <TextInputArea
        ref={textAreaRef}
        text={text}
        setText={setText}
        setSuggestions={setSuggestions}
      />
      <MicButton setText={setText} />
      <SuggestionsBox suggestions={suggestions} setText={setText} />
      <VirtualKeyboard updateText={updateText} currentText={text} />
    </div>
  );
};

export default MainEditor;
