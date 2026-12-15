import { AdminSidebarList } from "../helpers/admin.sidebar";
import { Sidebar } from "./sidebar";
type AdminProps = {
user: {
    role: "admin" | "semi_admin" | "employee";
  };
};

const Admin = ({user }: AdminProps) => {
  return (
    <main>
      <Sidebar items={AdminSidebarList}/> 
    </main>
  );
};

export default Admin;