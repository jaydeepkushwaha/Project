import React from "react";


function Image() {
    return (
        <div className="container" style={{backgroundColor :"#FF9B00"}}>
            <div className="card mb-3" style={{ maxWidth: "100%" ,backgroundColor :"#FF9B00"}}>
                <div className="row g-0">
                    <div className="col-md-4 ">
                        <img src="/Accets/jpimg.jpg" className="img-fluid  image" alt="image"/>
                    </div>
                    <div className="col-md-8">
                        <div className="card-body   m-5 about">
                            <h2 className="card-title"style={{marginBottom:"20px"}} >Jaydeep Kushwaha</h2>
                            <p className="card-text "><a href="#" ><i className="fa-solid fa-phone imageicon" ></i> Mob-no : 7723099257</a></p>
                            <p className="card-text"><a href="https://WWW.gmail.com" ><i className="fa-regular fa-envelope imageicon"></i> jaydeepkushwaha558@gmail.com</a></p>
                            <p className="card-text"><a href="https://www.linkedin.com/in/jaydeep-kushwaha-56001629a/" ><i className="fa-brands fa-square-linkedin imageicon"></i> Jaydeep kushwaha</a></p>
                            <p className="card-text"><a href="https://github.com/jaydeepkushwaha" ><i className="fa-brands fa-square-github imageicon"></i>jaydeepkushwaha</a></p>
                            <p className="card-text" style={{marginLeft:"23px"}}> DOB - 20/08/2004</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Image;