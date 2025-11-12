import { ThemeProvider } from "styled-components";
import { theme } from "./styles/theme";
import TodoList from "./components/TodoList";
import { RecoilRoot } from "recoil";

const App = () => {
  return (
    <RecoilRoot>
      <ThemeProvider theme={theme}>
        <TodoList />
      </ThemeProvider>
    </RecoilRoot>
  );
};

export default App;
