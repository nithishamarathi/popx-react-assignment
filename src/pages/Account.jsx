import "./Account.css";

function Account() {
  return (
    <div className="account-container">

      <div className="account-header">
        Account Settings
      </div>

      <div className="profile-card">

        <div className="profile">

          <img
            src="https://i.pravatar.cc/150?img=5"
            alt="profile"
          />

          <div>
            <h3>Marry Doe</h3>
            <p>marrydoe@gmail.com</p>
          </div>

        </div>

        <p className="bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore.
        </p>

      </div>

    </div>
  );
}

export default Account;