interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => (
  <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
    <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
  </header>
);
export default Header