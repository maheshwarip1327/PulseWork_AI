import { useEffect, useState } from 'react';
import SpotlightCard from './SpotlightCard';
import axios from 'axios';
import Header from './Header';

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get('https://dummyjson.com/users?limit=15')
      .then((res) => {
        const usersList = res.data.users.map((e) => ({
          id: e.id,
          firstName: e.firstName,
          lastName: e.lastName,
          username: e.username,
          age: e.age,
          gender: e.gender,
          email: e.email,
          phone: e.phone,
          image: e.image,
          role: e.company?.title || 'Member',
        }));
        setUsers(usersList);
        console.log(usersList);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
    <Header/>
      <h1>USERS</h1>

      {users.length > 0 ? (
        <div className="spotlight-grid">
          {users.map((u) => (
            <SpotlightCard
              key={u.id}
              theme="dark"
              spotlightColor="#ffffff"
              intensity={0.18}
              spotlightSize={260}
              softness={0.7}
              shape="circle"
              borderGlow={0.75}
              proximity={90}
              smoothing={0.3}
              grain={0.04}
              ambient={false}
              flare
            >
              <div>
                <div className="spotlight-card__header">
                  <img
                    src={u.image}
                    alt={`${u.firstName} ${u.lastName}`}
                    className="spotlight-card__avatar"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div>
                    <h2 className="spotlight-card__name">
                      {u.firstName} {u.lastName}
                    </h2>
                    <p className="spotlight-card__role">
                      @{u.username} • {u.role}
                    </p>
                  </div>
                </div>

                <div className="spotlight-card__badges">
                  <span className="spotlight-card__badge">Age: {u.age}</span>
                  <span className="spotlight-card__badge">{u.gender}</span>
                </div>

                <div className="spotlight-card__info">
                  <p>
                    <strong>Email:</strong> {u.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {u.phone}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="spotlight-card__btn"
                onClick={() => console.log(`Contact clicked for ${u.firstName} ${u.lastName}`)}
              >
                Get in touch
              </button>
            </SpotlightCard>
          ))}
        </div>
      ) : (
        <h2>Loading Users</h2>
      )}
    </>
  );
}

export default Users;