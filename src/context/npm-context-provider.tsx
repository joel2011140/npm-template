import { useMemo } from "react";
import { NPMContext } from "./npm-context";
import { INPMTemplateContextProps } from "./types";

export function NpmContextProvider({ children, values }: INPMTemplateContextProps) {
  
  return (
    <NPMContext.Provider value={{
      values: { user: { name: values?.user?.name } }
    }}>
      {children}
    </NPMContext.Provider>
  )
}