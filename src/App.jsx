import UserCard from "./UserCard";


const friends = [
  {
    id: 1,
    name: "Arun Kumar",
    age: 22,
    city: "Chennai",
    job: "Frontend Dev",
    avatar: "Arun",
  },
  {
    id: 2,
    name: "Priya Raj",
    age: 21,
    city: "Coimbatore",
    job: "UI Designer",
    avatar: "Priya",
  },
  {
    id: 3,
    name: "Karthik S",
    age: 23,
    city: "Madurai",
    job: "Backend Dev",
    avatar: "Karthik",
  },
  {
    id: 4,
    name: "Divya M",
    age: 22,
    city: "Trichy",
    job: "Data Analyst",
    avatar: "Divya",
  },
  {
    id: 5,
    name: "Vikram P",
    age: 24,
    city: "Bangalore",
    job: "Full Stack Dev",
    avatar: "Vikram",
  },
  {
    id: 6,
    name: "Sneha T",
    age: 21,
    city: "Hyderabad",
    job: "React Dev",
    avatar: "Sneha",
  },
];

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        padding: "2rem",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "0.5rem",
          fontSize: "28px",
        }}
      >
        My Friends 👥
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#888",
          marginBottom: "2rem",
          fontSize: "14px",
        }}
      >
        {friends.length} friends
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          justifyContent: "center",
        }}
      >
        {friends.map((friends) => (
          <UserCard
            key={friends.id}
            name={friends.name}
            age={friends.age}
            city={friends.city}
            job={friends.job}
            avatar={friends.avatar}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
