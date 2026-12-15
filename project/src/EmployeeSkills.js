function EmployeeSkills({ skills }) {
  return (
    <div style={{fontWeight:'bold'}}>
      <h3 style={{color:'grey'}}>Skills</h3>
      {skills.map((skill) => (
        <p>{skill}</p>
      ))}
    </div>
  );
}

export default EmployeeSkills;