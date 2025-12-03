interface NoteCardProps {
    title: string;
    preview: string;
    date: string,
    onClick: () => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ title, preview, date, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
  >
    <h3 className="font-semibold text-gray-900 mb-2 text-lg">{title}</h3>
    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{preview}</p>
    <span className="text-xs text-gray-400">{date}</span>
  </div>
);

export default NoteCard