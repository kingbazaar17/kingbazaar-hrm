import { DollarSignIcon, DoorOpen, UserGroup } from "lucide-react";

const Admin = () => {
  return (
    <main>
      <div className="max-w-2xl mx-auto dark:text-black grid md:grid-cols-3 grid-cols-2 place-items-center">
       {/* list number of emp, leaves applied */}
           <div className="p-4 dark:bg-amber-200 rounded-xl">
            <div className="dark:bg-amber-400 w-fit p-1 rounded-md">
              <UserGroup/>
            </div>
              <p className="text-xl font-sf-pro-semibold">70</p>
              <p className="text-lg">Total Employees</p>
           </div>
           <div className="p-4 dark:bg-cyan-600 rounded-xl">
            <div className="bg-cyan-300 w-fit p-1 rounded-md">
              <DoorOpen/>
            </div>
              <p className="text-lg">Total Leave applied</p>
              <p className="text-xl font-sf-pro-semibold">25</p>
           </div>

      </div>
    </main>
  );
};

export default Admin;