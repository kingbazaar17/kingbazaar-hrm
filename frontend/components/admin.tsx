// if not logged in redirect to admin/login

import CreateEmployee from "./adminStuff/create.employee"
import { LogoutButton } from "./logout.button"
// this is admin ui
const Admin = () => {
  return (
    <main>
      <CreateEmployee/>
      <LogoutButton/>
    </main>
  )
}

export default Admin