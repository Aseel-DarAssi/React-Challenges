const UserCard = ({ name, title }) => {
  return (
    <div className="user-card">
      <h2>{name}</h2>
      <p>{title}</p>
    </div>
  );
};

export default UserCard;

// const UserCard = (props) => {
//   const name = props.name;
//   const title = props.title;