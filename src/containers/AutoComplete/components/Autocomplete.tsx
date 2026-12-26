import { useEffect, useRef } from "react";
import type { Recipe } from "../index";

interface AutoCompleteProps {
  listId: string;
  data: Recipe[];
  activeIndex: number;
  onSelect: (recipe: Recipe) => void;
}

const AutoComplete = ({
  listId,
  data,
  activeIndex,
  onSelect,
}: AutoCompleteProps) => {
  const highlighted = useRef<HTMLDivElement>(null);

  useEffect(() => {
    highlighted.current?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div className="autocomplete" id={listId} role="listbox" aria-label="Recipes">
      {data.map((recipe, index) => (
        <div
          key={recipe.id}
          id={listId + "-" + recipe.id}
          role="option"
          aria-selected={index === activeIndex}
          ref={index === activeIndex ? highlighted : null}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(recipe)}
        >
          {recipe.name}
        </div>
      ))}
    </div>
  );
};

export default AutoComplete;
