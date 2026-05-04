import { CheckboxRow } from "./CheckboxRow";
import { Divider } from "./Divider";
import { DoneButton } from "./DoneButton";

type Page = {
  id: string;
  label: string;
};

type PageSelectorCardProps = {
  allSelected: boolean;
  pages: Page[];
  selectedPages: string[];
  onToggleAllPages: (checked: boolean) => void;
  onTogglePage: (pageId: string, checked: boolean) => void;
};

export function PageSelectorCard({
  allSelected,
  pages,
  selectedPages,
  onToggleAllPages,
  onTogglePage,
}: PageSelectorCardProps) {
  return (
    <article className="page-selector-card">
      <div className="page-selector-card__top">
        <CheckboxRow
          checked={allSelected}
          label="All pages"
          onChange={onToggleAllPages}
        />
        <Divider />
      </div>

      <div className="page-selector-card__list" role="group" aria-label="Pages">
        {pages.map((page) => (
          <CheckboxRow
            checked={selectedPages.includes(page.id)}
            key={page.id}
            label={page.label}
            onChange={(checked) => onTogglePage(page.id, checked)}
          />
        ))}
      </div>

      <div className="page-selector-card__bottom">
        <Divider />
        <DoneButton />
      </div>
    </article>
  );
}
