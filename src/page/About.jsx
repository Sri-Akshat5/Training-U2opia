import React, { useEffect, useState } from "react";

const About = () => {
  
  const [user, setUser] = useState(null);

 
  const [postResponse, setPostResponse] = useState(null);

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  
  const handlePostRequest = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "Hello React Interns",
        body: "This is a POST request example",
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => setPostResponse(data));
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-4">About Page</h1>

      
      <h2 className="text-lg font-semibold">GET API Example:</h2>
      {user ? (
        <p className="mt-2">
          User Name: <span className="font-bold">{user.name}</span>
        </p>
      ) : (
        <p>Loading user...</p>
      )}

     
      <div className="mt-6">
        <h2 className="text-lg font-semibold">POST API Example:</h2>

        <button
          onClick={handlePostRequest}
          className="mt-3 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Send POST Request
        </button>

        {/* POST API Output */}
        {postResponse && (
          <div className="mt-4 p-3 border rounded">
            <p className="font-bold">Post Created ✅</p>
            <p>ID: {postResponse.id}</p>
            <p>Title: {postResponse.title}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
