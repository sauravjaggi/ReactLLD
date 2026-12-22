import "./App.css";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "./theme";
import Tab from "./components/common/Tab";
import StackContainer from "./containers/Stack";
import Cart from "./containers/Cart";
import AutoCompleteContainer from "./containers/AutoComplete";
import KanbanBoard from "./containers/Kanban";
import { ToastProvider } from "./app/ToastContext/ToastContext";
import ProductPage from "./containers/ProductList";
import CommentContainer from "./containers/Comments";

const containers = [
  { id: "kanban", label: "Kanban", content: <KanbanBoard /> },
  {
    id: "autocomplete",
    label: "Autocomplete",
    content: <AutoCompleteContainer />,
  },
  {
    id: "products",
    label: "Infinite Scroll Product List",
    content: <ProductPage />,
  },
  { id: "cart", label: "Cart", content: <Cart /> },
  { id: "comments", label: "Comments", content: <CommentContainer /> },
  { id: "stack", label: "Stack", content: <StackContainer /> },
];

function App() {
  return (
    <ToastProvider maxToasts={5} position="bottom-right">
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Tab items={containers} ariaLabel="Containers" />
      </ThemeProvider>
    </ToastProvider>
  );
}

export default App;
