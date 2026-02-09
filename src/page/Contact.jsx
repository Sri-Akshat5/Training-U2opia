import React, { useEffect, useState } from "react";
import axios from "axios";

const Contact = () => {
  
  const [user, setUser] = useState(null);

  
  const [postResponse, setPostResponse] = useState(null);

 
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users/2")
      .then((res) => {
        setUser(res.data);
      })
      .catch((error) => {
        console.log("GET Error:", error);
      });
  }, []);

 
  const handlePostRequest = () => {
    axios
      .post("https://jsonplaceholder.typicode.com/posts", {
        title: "Axios POST Example",
        body: "Hello from Contact Page",
        userId: 2,
      })
      .then((res) => {
        setPostResponse(res.data);
      })
      .catch((error) => {
        console.log("POST Error:", error);
      });
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-4">Contact Page</h1>

      {/* ✅ GET API Output */}
      <h2 className="text-lg font-semibold">GET API Example (Axios):</h2>

      {user ? (
        <p className="mt-2">
          User Email: <span className="font-bold">{user.email}</span>
        </p>
      ) : (
        <p>Loading user...</p>
      )}

      {/* ✅ POST API Example */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold">POST API Example (Axios):</h2>

        <button
          onClick={handlePostRequest}
          className="mt-3 px-4 py-2 bg-green-500 text-white rounded"
        >
          Send POST Request
        </button>

        {/* POST Response Output */}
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

export default Contact;
