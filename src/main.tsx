import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./app";
import { IUser } from "./context/types";
import { NpmContextProvider } from "./context/npm-context-provider"

const root = ReactDOM.createRoot(document.getElementById("app")!);

const user: IUser = {
  email: "johndoe@gmail.com",
  name: "John Doe"
};


root.render(
  <React.StrictMode>
    <NpmContextProvider values={{
      user
    }} >
      <App />
    </NpmContextProvider>
  </React.StrictMode>
);
