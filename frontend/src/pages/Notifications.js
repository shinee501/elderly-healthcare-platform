import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {

  const [notifications,
    setNotifications] =
    useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications =
    async () => {

      try {

        const res =
          await API.get(
            "/notifications"
          );

        setNotifications(
          res.data
        );

      } catch (error) {

        console.log(error);

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Notifications
      </h2>

      {notifications.length === 0 ? (

        <p>
          No Notifications
        </p>

      ) : (

        notifications.map(
          (item) => (

            <div
              key={item._id}
              className="card p-3 mb-2"
            >

              <h6>
                {item.message}
              </h6>

              <small>
                {
                  new Date(
                    item.createdAt
                  ).toLocaleString()
                }
              </small>

            </div>

          )
        )

      )}

    </div>
  );
}

export default Notifications;