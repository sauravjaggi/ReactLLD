import "./App.css";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "./theme";
// import AutoCompleteContainer from "./containers/AutoComplete";
import KanbanBoard from "./containers/Kanban";
// import ProductPage from "./containers/ProductList";
// import CommentContainer from "./containers/Comments";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* <AutoCompleteContainer /> */}
      <KanbanBoard />
      {/* <ProductPage /> */}
    </ThemeProvider>
  );
}

export default App;
