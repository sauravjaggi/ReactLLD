import { useEffect, useId, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";
import { useDebounce } from "../../utils/useDebounce";
import AutoComplete from "./components/Autocomplete";
import { useCache } from "../../utils/useCache";
import "./index.scss";

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

interface RecipeSearchResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

const AutoCompleteContainer = () => {
  const [userInput, setUserInput] = useState<string>("");
  const [data, setData] = useState<Recipe[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const debounceInput = useDebounce(userInput, 250);

  const listId = useId();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { get, set } = useCache<string, Recipe[]>();
  const expanded = open && data.length > 0;
  const active = expanded ? data[activeIndex] : undefined;

  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  const updateInput = (value: string) => {
    setUserInput(value);
    setData([]);
    setError("");
    setActiveIndex(-1);
    setOpen(Boolean(value));
  };

  const selectRecipe = (recipe: Recipe) => {
    setUserInput(recipe.name);
    setData([]);
    close();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    } else if (event.key === "Enter" && active) {
      event.preventDefault();
      selectRecipe(active);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!userInput) return;
      event.preventDefault();
      setOpen(true);
      if (!data.length) return;

      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => {
        if (index === -1) return step === 1 ? 0 : data.length - 1;
        return (index + step + data.length) % data.length;
      });
    }
  };

  useEffect(() => {
    if (!open || !userInput || debounceInput !== userInput) {
      setLoading(false);
      return;
    }
    const cached = get(userInput);
    if (cached) {
      setData(cached);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    const search = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          "https://dummyjson.com/recipes/search?q=" + encodeURIComponent(userInput),
          { signal },
        );
        if (!response.ok) throw new Error(response.statusText);
        const result: RecipeSearchResponse = await response.json();
        if (signal.aborted) return;
        setData(result.recipes);
        set(userInput, result.recipes);
      } catch (err) {
        if (!signal.aborted) {
          setError(err instanceof Error ? err.message : String(err));
        }
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    };

    search();
    return () => controller.abort();
  }, [open, userInput, debounceInput, get, set]);

  return (
    <Box className="recipe-search">
      <Box className="recipe-search__panel">
        <Typography component="p" className="recipe-search__eyebrow">
          Recipe Finder
        </Typography>
        <Typography component="h1" className="recipe-search__heading">
          Find your next recipe
        </Typography>
        <Typography component="p" className="recipe-search__subheading">
          Search by name, ingredient, or cuisine.
        </Typography>

        <TextField
          id="search"
          autoFocus
          fullWidth
          value={userInput}
          onChange={(event) => updateInput(event.target.value)}
          onBlur={close}
          onFocus={() => setOpen(Boolean(userInput))}
          slotProps={{
            htmlInput: {
              role: "combobox",
              autoComplete: "off",
              "aria-label": "Search recipes",
              "aria-autocomplete": "list",
              "aria-expanded": expanded,
              "aria-controls": expanded ? listId : undefined,
              "aria-activedescendant": active ? listId + "-" + active.id : undefined,
              onKeyDown: handleKeyDown,
            },
          }}
          placeholder='Try "pasta" or "chicken curry"'
          className="recipe-search__input"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon className="recipe-search__search-icon" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {loading ? (
                  <CircularProgress size={18} thickness={5} />
                ) : userInput ? (
                  <IconButton
                    size="small"
                    onClick={() => updateInput("")}
                    aria-label="Clear search"
                  >
                    <ClearRoundedIcon fontSize="small" />
                  </IconButton>
                ) : null}
              </InputAdornment>
            ),
          }}
        />

        {error && (
          <Typography component="p" className="recipe-search__error">
            Something went wrong: {error}
          </Typography>
        )}

        <Box className="recipe-search__results">
          {expanded && (
            <AutoComplete
              listId={listId}
              data={data}
              activeIndex={activeIndex}
              onSelect={selectRecipe}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default AutoCompleteContainer;
