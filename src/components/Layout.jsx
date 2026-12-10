import { NavLink, Outlet } from "react-router";

export default function Layout() {
    return (
        <div className="sheet">
            <header>
                <p className="kicker">Statement of utility readings</p>
                <h1>EstateBill</h1>
                <p className="sub">Household Utility Billing</p>
            </header>
            <nav>
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/households">Households</NavLink>
                <NavLink to="/meter-readers">Meter readers</NavLink>
                <NavLink to="/utility-types">Utility types</NavLink>
                <NavLink to="/blocks">Blocks</NavLink>
                <NavLink to="/meter-readings">Meter readings</NavLink>
                </nav>
                <main>
                    <Outlet />
                </main>
                </div>
    );
}