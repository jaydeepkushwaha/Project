import React from "react";


function Project() {
    return (
        <div className="container p-5" >
            <div>
                <h1><i class="fas fa-lightbulb"></i> Projects </h1>
            </div>
            <div>
                <div style={{ lineHeight: "50px" }}>

                    <div className="skills-container p-5">
                        {/* <!-- Skill 1 --> */}
                        <div className="skill-card">
                            <img style={{height:"80px", width :" 80px"}} src="Accets\webapp_logo_07_brackets_cursor.svg"/>
                            <h3>SimuTrade <br/> (React Based Full-Stack Web Application)</h3>
                        </div>

                        {/* <!-- Skill 2 --> */}
                        <div className="skill-card">
                            <i className="fa fa-laptop-code"></i>
                            <h3>Web app<br/> (Mern Based Full-Stack Web Application)</h3>
                        </div>

                        {/* <!-- Skill 3 --> */}
                        <div className="skill-card">
                            <i className="fas fa-laptop-code"></i>
                            <h3>MY-Portfolio</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Project;