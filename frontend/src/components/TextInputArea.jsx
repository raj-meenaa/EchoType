import React, { useRef, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';

const TextInputArea = forwardRef(({ text, setText, setSuggestions }, ref) => {
  const debounceTimeout = useRef(null);

  const handleChange = (e) => {
    const newText = e.target.value;
    internalUpdate(newText);
  };

  const internalUpdate = (newText) => {
    setText(newText);

    const lastChar = newText.slice(-1);
    if (lastChar === ' ' || lastChar === '.') {
      callNextWordAPI(newText);
    } else {
      debounceAutocomplete(newText);
    }
  };

  // Expose method to parent
  useImperativeHandle(ref, () => ({
    handleExternalChange: internalUpdate,
  }));

  const debounceAutocomplete = (input) => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);

    debounceTimeout.current = setTimeout(() => {
      const lastWord = input.split(/\s+/).pop();
      if (lastWord.length > 0) {
        callAutocompleteAPI(lastWord);
      }
    }, 400);
  };

  const callAutocompleteAPI = async (partialText) => {
    try {
      const res = await axios.post('http://localhost:5001/api/autocomplete', { partialText });
      setSuggestions(res.data.suggestions || []);
    } catch (err) {
      console.error('Autocomplete API failed:', err?.response?.data || err.message);
    }
  };

  const callNextWordAPI = async (sentence) => {
    try {
      const res = await axios.post('http://localhost:5001/api/nextword', { sentence });
      setSuggestions(res.data.suggestions || []);
    } catch (err) {
      console.error('Next-word API failed:', err);
    }
  };

  return (
    <textarea
      className="w-full h-48 p-4 text-lg border rounded-md"
      placeholder="Start typing or use mic..."
      value={text}
      onChange={handleChange}
    />
  );
});

export default TextInputArea;
