// About.jsx — about page of the portfolio (personal background, skills, and experience).
function About() {
    return (
        <section>
            <h1 className="page-title">About Me</h1>

            <div className="about-layout">
                <img
                    src="/images/Wenbo_Lin_Portrait.webp"
                    width="720"
                    height="960"
                    fetchPriority="high"
                    alt="Photo of Wenbo Lin"
                    className="profile-photo"
                />

                <div>
                    <h2>Wenbo Lin</h2>
                    <p>
                        I am a passionate software engineering student at the Centennial College, specializing in web and mobile development. I am particularly interested in creating user-friendly applications that solve real-world problems.
                    </p>
                    <p>
                        I am currently looking for co-op opportunities to gain more hands-on experience and contribute to innovative projects.
                    </p>
                    <a href="/Wenbo_Lin_Resume.pdf" target="_blank" rel="noreferrer" className="btn btn-primary">
                        View My Resume (PDF)
                    </a>
                </div>
            </div>
        </section>
    );
}

export default About;
