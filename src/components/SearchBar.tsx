interface SearchBarProps {
  placeholder?: string;
}

const SearchBar = ({placeholder = "Buscar notas..."}: SearchBarProps) => {
    return (
        <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                </svg> 
            </div>
            <input
                type="text"
                placeholder={placeholder}
                className="w-full h-11 pl-10 pr-4 bg-secondary/60 border border-border/50 rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
            />
        </div>
    )
}


export default SearchBar