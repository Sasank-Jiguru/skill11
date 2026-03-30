import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [data, setData] = useState({});

  useEffect(() => {
    const username = localStorage.getItem("user");

    axios
      .get(`http://localhost:8080/user/${username}`)
      .then((res) => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      <p>Username: {data.username}</p>
    </div>
  );
}

export default Profile;