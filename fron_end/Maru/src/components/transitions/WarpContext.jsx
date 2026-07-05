import { createContext, useState } from "react";
import PropTypes from "prop-types";

export const WarpContext = createContext();

export function WarpProvider({ children }) {
  const [isWarping, setIsWarping] = useState(false);

  return (
    <WarpContext.Provider value={{ isWarping, setIsWarping }}>
      {children}
    </WarpContext.Provider>
  );
}

WarpProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
