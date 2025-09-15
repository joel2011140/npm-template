import { createContext, useContext } from "react"
import { INPMTemplateContextProps } from "./types"

export const NPMContext = createContext<INPMTemplateContextProps>({})

export function useNpmContext () {
  const context = useContext(NPMContext)
  if (!context) {
    throw new Error("Use it within the designed context... broo")
  }
  return context
}