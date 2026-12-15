import EmployeeSkills from "./EmployeeSkills";

function EmployeeCard({ employee }) {
  return (
    <div style={{fontWeight:"bold"}}>
      <h2 style={{color:'gray'}}>Employee Details</h2>
      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
      <p>Salary: ₹{employee.salary}</p>
      <hr/>
      <EmployeeSkills skills={employee.skills} />
    </div>
  )
}

export default EmployeeCard