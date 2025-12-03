import { ArrowLeft, Save } from "lucide-react";

interface Note {
  id: number;
  title: string;
  preview: string;
  date: string;
}

interface EditorProps {
  note: Note | null;
  onBack: () => void;
}


const Editor: React.FC<EditorProps> = ({ note, onBack }) => {
    return (
        <div>
            <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10 flex items-center gap-3">
                <button
                    onClick={onBack}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-semibold text-gray-900">
                    {note ? `Editar Nota` : `Nova nota`}
                </h1>
            </header>

            <div className="p-4 space-y-4">
                <input
                    type="text"
                    placeholder="Título da nota"
                    defaultValue={note?.title || ''}
                    className="w-full px-4 py-3 text-xl font-semibold rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white placeholder-gray-400" />

                <textarea
                    placeholder="Comece a escrever..."
                    defaultValue={note?.preview || ''}
                    rows={15}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white resize-none placeholder-gray-400" />

                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <Save className="w-5 h-5" />
                    Salvar Nota
                </button>
            </div>
        </div>
    )
}

export default Editor