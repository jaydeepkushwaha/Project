import React from "react";


function Skill() {
    return (
        <div className="container p-5" style={{backgroundColor:"#ff9b00"}}>
            <div>
                <h1><i className="fa-solid fa-laptop imageicon"></i>Skills</h1>
            </div>

            <div style={{lineHeight :"50px"}}>

                <div className="skills-container p-5">
                    {/* <!-- Skill 1 --> */}
                    <div className="skill-card">
                        <i className="fas fa-code"></i>
                        <h3>Full-Stack Web Development</h3>
                    </div>

                    {/* <!-- Skill 2 --> */}
                    <div className="skill-card">
                        <i className="fas fa-project-diagram"></i>
                        <h3>DSA with Java</h3>
                    </div>

                    {/* <!-- Skill 3 --> */}
                    <div className="skill-card">
                        <i className="fab fa-java"></i>
                        <h3>Java Full-Stack Development</h3>
                    </div>
                </div>
                
                <div className="skills-container p-5">
                    {/* <!-- Skill 1 --> */}
                    <div className="skill-card">
                        <i className="fas fa-cubes"></i>
                        <h3>CS-Fundamentals</h3>                        
                    </div>

                    {/* <!-- Skill 2 --> */}
                    <div className="skill-card">
                        <i className="fas fa-language"></i>
                        <h3>English-Communication </h3>
                    </div>

                    {/* <!-- Skill 3 --> */}
                    <div className="skill-card">
                        <i className="fas fa-laptop-code"></i>
                        <h3>Tools & Platforms</h3>
                        <p>Git, GitHub, VS Code</p>
                    </div>
                </div>



            </div>

        </div>
    )
}

export default Skill;