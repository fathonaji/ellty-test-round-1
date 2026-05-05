import { useState } from "react";
import "./App.css";
import { PageSelectorCard } from "./components/PageSelectorCard";

type Page = {
  id: string;
  label: string;
};

const pages: Page[] = [
  { id: "page-1", label: "Page 1" },
  { id: "page-2", label: "Page 2" },
  { id: "page-3", label: "Page 3" },
  { id: "page-4", label: "Page 4" },
  { id: "page-5", label: "Page 5" },
  { id: "page-6", label: "Page 6" },
];

function App() {
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const allSelected = selectedPages.length === pages.length;

  const toggleAllPages = (checked: boolean) => {
    setSelectedPages(checked ? pages.map((page) => page.id) : []);
  };

  const togglePage = (pageId: string, checked: boolean) => {
    setSelectedPages((current) => {
      if (checked) {
        return [...current, pageId];
      }

      return current.filter((id) => id !== pageId);
    });
  };

  return (
    <main className="app-shell">
      <PageSelectorCard
        allSelected={allSelected}
        onToggleAllPages={toggleAllPages}
        onTogglePage={togglePage}
        pages={pages}
        selectedPages={selectedPages}
      />
      {/* 
      <p className="app-note">
        <span className="app-note__label">Note:</span> Run the prototype to see
        what you should get as a result.
      </p> */}
    </main>
  );
}

export default App;
