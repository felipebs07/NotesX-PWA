import { useState } from "react";
import Editor from "./components/Editor";
import Home from "./pages/Home";

interface Note {
  id: number;
  title: string;
  preview: string;
  date: string;
}

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'editor'>('home');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const handleCreateNote = (): void => {
    setSelectedNote(null);
    setCurrentScreen('editor');
  };

  const handleEditNote = (note: Note): void => {
    setSelectedNote(note);
    setCurrentScreen('editor');
  };

  const handleBack = (): void => {
    setCurrentScreen('home');
    setSelectedNote(null);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white min-h-screen">
      {currentScreen === 'home' ? (
        <Home 
          onCreateNote={handleCreateNote}
          onEditNote={handleEditNote}
        />
      ) : (
        <Editor 
          note={selectedNote}
          onBack={handleBack}
        />
      )}
    </div>
  );
};

export default App;