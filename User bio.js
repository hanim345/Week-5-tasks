{
  function createUserBio() {
    const name = prompt("Enter your Name:");
    const work = prompt("Enter your Work:");
    const organization = prompt("Enter your Organization:");
    
    const bio = `
    User Bio
    Name: ${name}
    Work: ${work}
    Organization: ${organization}
  `;
    return bio;
  }
  
  const userBio = createUserBio();
  console.log(userBio);
}