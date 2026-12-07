// Services.jsx — services page of the portfolio (list of services offered).
const offeredServices = [
    { id: 1, name: "Web Development", image: "/images/service-web.svg", description: "Responsive websites with HTML, CSS, JavaScript and React." },
    { id: 2, name: "Python Programming", image: "/images/service-code.svg", description: "Command-line tools, data processing and automation scripts in Python." },
    { id: 3, name: "Requirements & UML Design", image: "/images/service-design.svg", description: "Use-case specifications plus UML activity and sequence diagrams." },
    { id: 4, name: "Databases & Back-end", image: "/images/service-api.svg", description: "SQL databases, and REST APIs with Node.js, Express and MongoDB." },
];

function Services() {
    return (
        <section>
            <h1 className="page-title">Services</h1>
            <div className="card-grid">
                {offeredServices.map((service) => (
                    <article key={service.id} className="card service-card">
                        <img src={service.image} alt="" className="service-icon" />
                        <div className="card-body">
                            <h2>{service.name}</h2>
                            <p>{service.description}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Services;