import { NavLink } from "react-router";

export function Nav() {
    return (
        <nav>
            <NavLink to="/" end>
                Home
            </NavLink>
            <NavLink to="/items" end>
                Items
            </NavLink>
        </nav>
    );
}
