import { ReactNode } from "react";

export interface IUser {
  name?: string
  email?: string
}

export interface INPMTemplateContextProps {
  children?: ReactNode
  values?: {
    user?: IUser
  }
}