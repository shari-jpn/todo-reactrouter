import { Component } from "react";
import Ejemplo from "../pages/ejemplo";
import Home from "../pages/home";
import Layout from "./Layout";
import sharik from "../pages/sharik";
import Sharik from "../pages/sharik";

export const childrenRouterList = [
    {
        index: true,
        Component: Home,
        text: "Home"
    },
    {
        path: "login",
        Component: Ejemplo,
        text: "Ejemplo"
    },
    {
        path: "Sharik" ,
        Component: Sharik,
        text: "SharikP"
    }
]