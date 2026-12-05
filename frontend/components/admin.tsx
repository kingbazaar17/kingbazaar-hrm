import CreateEmployee from "./adminStuff/create.employee";
import GetAllEmployeeList from "./adminStuff/get.all.employee.list";
import { LogoutButton } from "./logout.button";

type AdminProps = {
user: {
    role: "admin" | "semi_admin" | "employee";
  };
};

const Admin = ({user }: AdminProps) => {
  return (
    <main>
      <CreateEmployee />
      <GetAllEmployeeList/>
      <LogoutButton user={user} />
    </main>
  );
};

export default Admin;