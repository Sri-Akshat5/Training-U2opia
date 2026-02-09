import React from 'react'

const Projects = () => {


  const promise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
      resolve("Data received!");
    } else {
      reject("Error occurred!");
    }
  });

  promise
    .then((result) => console.log(result))
    .catch((error) => console.log(error));


  const getUsers = async () => {
      const res = await fetch("/users");
      const data = await res.json();
      console.log(data);
    };

  return (
    <div>Projects{getUsers()}</div>
  )
}

export default Projects