import React from "react";
import { useNpmContext } from "../context/npm-context";

export function HelloWorld() {
  const { values } = useNpmContext()
  
  return (
    <div>{`Hello ${values?.user?.name}`}</div>
  )
}