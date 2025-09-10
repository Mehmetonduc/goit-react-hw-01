import css from "./FriendListItem.module.css";

const FriendListItem = ({ friend }) => {
  return (
    <>
      <img src={friend.avatar} alt="Avatar" width="150" />
      <p className={css.name}>{friend.name}</p>
      {friend.isOnline ? (
        <p className={css.same} style={{ color: "green" }}>
          Online
        </p>
      ) : (
        <p className={css.same} style={{ color: "red" }}>
          Offline
        </p>
      )}
    </>
  );
};

export default FriendListItem;
