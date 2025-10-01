import { Link } from 'react-router-dom';
import NavigationBar from '../widgets/NavigationBar';
import { useState } from 'react';
import api from '../shared/awakelistAPI';

function SignUp() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');

  function handleUsernameChange(e) {
    setUsername(e.target.value);
  }
  function handleEmailChange(e) {
    setEmail(e.target.value);
  }
  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }
  function handleRepeatChange(e) {
    setRepeat(e.target.value);
  }

  async function handleSumbit(e) {
    e.preventDefault();
    const newAccount = {
      username: username,
      password: password,
      email: email,
    };

    try {
      const response = await api.post('/register', newAccount);
      console.log(response)
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  }
  return (
    <div>
      <NavigationBar />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <form onSubmit={handleSumbit}>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={handleUsernameChange}
        />
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={handleEmailChange}
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={handlePasswordChange}
        />
        <input
          type="password"
          placeholder="repeat password"
          value={repeat}
          onChange={handleRepeatChange}
        />
        <button
          type="submit"
          className="font-grover text-3xl cursor-pointer rounded-full px-5 bg-search-peach"
        >
          let's go!
        </button>
      </form>
      <button
        type="button"
        className="font-grover text-3xl cursor-pointer rounded-full px-5 bg-search-peach"
      >
        <Link to="/signin">log in</Link>
      </button>
      <button
        type="button"
        className="font-grover text-3xl cursor-pointer rounded-full px-5 bg-search-peach"
      >
        <Link to="/moderator">be a moderator</Link>
      </button>
    </div>
  );
}

export default SignUp;
