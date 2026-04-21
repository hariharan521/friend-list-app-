import React from "react";

const UserCard = ({ name, age, city, job, avatar }) => {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5 rem",
        width: "200px",
        textAlign: "center",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        transition: "transform 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatar}`}
        alt={name}
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          backgroundColor: "#fof2f5",
          marginBottom: "0.75rem",
        }}
      />

      <h3 style={{ fontSize: "16px", marginBottom: "4px" }}>{name}</h3>
      <p
        style={{
          color: "#6366f1",
          fontSize: "13px",
          fontWeight: "500",
          marginBottom: "4px",
        }}
      >
        {job}
      </p>

      <p style={{ color: "#888", fontSize: "13px", marginBottom: "4px" }}>
        🎂 {age} years
      </p>
      
      <p style={{ color: "#888", fontSize: "13px" }}>📍 {city}</p>
    </div>
  );
};

export default UserCard;
