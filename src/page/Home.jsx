import React from "react";

const Home = ({ name, Age, setAge }) => {
  const handleOnClick = () => {
    try {
      setTimeout(() => {
        if (typeof Age !== "number") {
          throw new Error("Age must be a number");
        }

        setAge(Age + 1);
      }, 1000);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  return (
    <div>
      {name} {Age}
      <button
        onClick={handleOnClick}
        className="ml-2 p-2 bg-blue-500 text-white rounded-md mt-4"
      >
        Increase Age
      </button>
    </div>
  );
};

export default Home;
