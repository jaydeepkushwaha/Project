import React from "react";
import Navbar from "./Navbar";
import Image from "./Image";
import Education from "./Education";
import Skill from "./Skill";
import Project from "./Project";
import Experiance from "./Experiance";
import Footer from "./Footer";

function Home (){
    return(
        <>
        <Navbar/>
        <Image/>
        <Education/>
        <Skill/>
        <Project/>
        <Experiance/>
        <Footer/>
        </>
    )
}
export default Home ;