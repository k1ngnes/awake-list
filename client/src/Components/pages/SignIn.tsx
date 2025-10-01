import { Link } from 'react-router-dom';
import NavigationBar from '../widgets/NavigationBar';
import { useState } from 'react';
import api from '../shared/awakelistAPI';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleEmailChange(e) {
    setEmail(e.target.value);
  }
  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }
  async function handleSumbit(e) {
    e.preventDefault();
    const loginAccount = {
      password: password,
      email: email,
    };
    
    try {
      const response = await api.post('/login', loginAccount);
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  }

  return (
    <div>
      <NavigationBar />
      <form onSubmit={handleSumbit}>
        <input
          type="email"
          placeholder="username"
          value={email}
          onChange={handleEmailChange}
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={handlePasswordChange}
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
        <Link to="/signup">registration</Link>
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

export default SignIn;
