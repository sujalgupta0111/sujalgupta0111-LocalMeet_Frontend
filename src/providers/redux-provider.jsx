
import { Provider } from "react-redux";
import { stores } from "../store/store";

const ReduxProvider = ({ children }) => {
  return <Provider store={stores}>{children}</Provider>;
};

export default ReduxProvider;