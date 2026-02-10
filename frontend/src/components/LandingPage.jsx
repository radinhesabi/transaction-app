import { Outlet } from "react-router-dom";

function LandingPage() {
  return (
    <section className="container">
      <Outlet />
    </section>
  );
}

export default LandingPage;
