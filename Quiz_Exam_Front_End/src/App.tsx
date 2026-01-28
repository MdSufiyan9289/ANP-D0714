import "./App.css";
import AppRoute from "./route/AppRoute";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import store from "./store/index";
import AppContext from "./context/AppContext";

function App() {
  return (
    <>
      <Provider store={store}>
        <Toaster />
        <AppContext>
          <AppRoute />
        </AppContext>
      </Provider>
    </>
  );
}

export default App;
