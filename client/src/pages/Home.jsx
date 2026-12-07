// Home.jsx — landing page of the portfolio (welcome message + mission statement).
import { Link, useLocation } from "react-router-dom";

function Home() {
    const location = useLocation();
    const senderName = location.state?.senderName;
    const bannerMessage =
        location.state?.bannerMessage ||
        (senderName ? `Thank you, ${senderName}! Your message has been received.` : "");

    return (
        <section>
            {bannerMessage && (
                <div className="success-banner" role="status">{bannerMessage}</div>
            )}
            <div className="hero">
                <p className="eyebrow">Software Engineering Student · Toronto</p>
                <h1>
                    Hi, I'm <span className="highlight">Wenbo Lin</span>
                </h1>
                <p className="lead">
                    Welcome to my portfolio. I build web and mobile applications and enjoy
                    turning complex ideas into simple, useful products.
                </p>
                <div className="button-row">
                    <Link to="/about" className="btn btn-primary">About Me</Link>
                    <Link to="/projects" className="btn btn-tonal">View My Projects</Link>
                </div>
            </div>

            <div className="mission-card">
                <h2>My Mission</h2>
                <p>
                    To write clean, reliable software that makes everyday information easier
                    to understand, and to keep learning something new with every project.
                </p>
                <p>
                    I’m looking for a software engineering co-op in Toronto. If you’d like to discuss
                    a role or a project, <Link to="/contact">get in touch</Link>.
                </p>
            </div>
        </section>
    );
}

export default Home;
