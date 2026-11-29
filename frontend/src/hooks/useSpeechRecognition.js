import { useCallback, useEffect, useRef, useState } from 'react';

const SpeechRecognition =
  typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

export function useSpeechRecognition({ lang = 'en-IN' } = {}) {
  const [supported] = useState(Boolean(SpeechRecognition));
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);
  const finalRef = useRef('');

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Recognition may already have stopped.
      }
    }
    setListening(false);
  }, []);

  const start = useCallback(() => {
    if (!SpeechRecognition) {
      setError('Speech recognition is not available in this browser. Use the text editor below.');
      return;
    }
    setError('');
    try {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      const recognition = new SpeechRecognition();
      recognition.lang = lang;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
        setError('');
      };

      recognition.onresult = (event) => {
        let interimText = '';
        let finalText = '';
        for (let index = event.resultIndex; index < event.results.length; index += 1) {
          const result = event.results[index];
          if (result.isFinal) finalText += result[0].transcript;
          else interimText += result[0].transcript;
        }
        if (finalText) {
          finalRef.current = `${finalRef.current} ${finalText}`.replace(/\s+/g, ' ').trim();
          setTranscript(finalRef.current);
        }
        setInterim(interimText);
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setError('Microphone permission was denied. You can type your experience instead.');
        } else if (event.error === 'no-speech') {
          setError('No speech was detected. Try again or use the manual editor.');
        } else if (event.error !== 'aborted') {
          setError('Speech recognition stopped unexpectedly. You can continue in the text editor.');
        }
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
        setInterim('');
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setError('Could not start speech recognition. Use the manual text editor.');
      setListening(false);
    }
  }, [lang]);

  const reset = useCallback(() => {
    stop();
    finalRef.current = '';
    setTranscript('');
    setInterim('');
    setError('');
  }, [stop]);

  const updateTranscript = useCallback((value) => {
    finalRef.current = value;
    setTranscript(value);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore cleanup errors.
        }
      }
    };
  }, []);

  return {
    supported,
    listening,
    transcript,
    interim,
    error,
    start,
    stop,
    reset,
    setTranscript: updateTranscript,
  };
}
