import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Home from "./Home.jsx";

function renderHome(state) {
    return renderToStaticMarkup(
        <MemoryRouter initialEntries={[{ pathname: "/", state }]}>
            <Home />
        </MemoryRouter>,
    );
}

describe("Home page", () => {
    it("links to About Me and Projects", () => {
        const html = renderHome();
        expect(html).toContain('href="/about"');
        expect(html).toContain('href="/projects"');
        expect(html).not.toContain('role="status"');
    });

    it("announces a contact confirmation when there is a sender", () => {
        expect(renderHome({ senderName: "Jordan" })).toContain(
            'role="status">Thank you, Jordan! Your message has been received.',
        );
    });

    it("announces the explicit sign-out confirmation first", () => {
        expect(renderHome({
            senderName: "Jordan",
            bannerMessage: "You have signed out.",
        })).toContain('role="status">You have signed out.');
    });
});
