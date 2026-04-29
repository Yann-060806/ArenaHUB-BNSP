import React, { useState } from "react";
import MySidebar from "../../components/MySidebar/MySidebar";
import NavbarAdmin from "../../components/NavbarAdmin/NavbarAdmin";
import "./DashboardLayout.css";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  const [search, setSearch] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="dashboard-layout">
      <MySidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((prev) => !prev)}
      />

      <div className="dashboard-main">
        <NavbarAdmin search={search} setSearch={setSearch} />

        <main className="dashboard-content">
          <Outlet context={{ search }} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
