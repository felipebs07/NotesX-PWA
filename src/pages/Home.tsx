// import { useNavigate } from "react-router-dom"
import { Plus, Search } from "lucide-react";
import Header from "../components/Header"
import NoteCard from "../components/NoteCard";

interface Note {
  id: number;
  title: string;
  preview: string;
  date: string;
}

interface HomeProps {
  onCreateNote: () => void;
  onEditNote: (note: Note) => void;
}

const mockNotes = [
    {
      id: 1,
      title: "Lista de Compras",
      preview: "Arroz, feijão, macarrão, tomate, cebola...",
      date: "Hoje, 14:30"
    },
    {
      id: 2,
      title: "Ideias para o Projeto",
      preview: "Implementar dark mode, adicionar categorias, sistema de tags...",
      date: "Ontem, 09:15"
    },
    {
      id: 3,
      title: "Reunião com Cliente",
      preview: "Discutir requisitos do novo módulo e timeline de entrega",
      date: "2 dias atrás"
    },
    {
      id: 4,
      title: "Receita de Bolo",
      preview: "3 ovos, 2 xícaras de açúcar, 1 xícara de óleo...",
      date: "3 dias atrás"
    }
];


const Home: React.FC<HomeProps> = ({ onCreateNote, onEditNote }) => {
   // const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-background">
            <Header title="NotesX" />

            <div className="p-4 space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Buscar notas..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    />
                </div>
            </div>

            <div className="space-y-3 pb-20">
                {mockNotes.map(note => (
                    <NoteCard
                    key={note.id}
                    title={note.title}
                    preview={note.preview}
                    date={note.date}
                    onClick={() => onEditNote(note)}
                />
            ))}
            </div>

            <button
                onClick={onCreateNote}
                className="fixed bottom-6 right-6 bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
                <Plus className="w-6 h-6" />
            </button>
        </div>
    )
}

export default Home
