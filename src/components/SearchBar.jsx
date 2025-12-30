import { Search } from "lucide-react";
import "../styles/SearchBar.css";

export default function SearchBar({ value, onChange, onSearch }) {
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      onSearch();
    }
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Digite o nome da cidade..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button onClick={onSearch} aria-label="Buscar clima">
        <Search size={20} />
      </button>
    </div>
  );
}
