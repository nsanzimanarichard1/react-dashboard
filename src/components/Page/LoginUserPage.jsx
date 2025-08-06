import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { LoginProvider } from '../../Provider/loginUserProvider';
import { useLogin } from '../../Hooks/useLogin';
import { useUsers } from '../../Hooks/useUsers';

const LoginUserPage = () => {
  const { users } = useUsers();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const findUser = users.find((user) => user.email === email && user.password === Number(password));

    if (findUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(findUser))
      navigate('/dashboard');
    } else {
         alert("usernot found")
      setError('Invalid email or password');
    }
  };
  
  return (
    <div className='flex bg-[var(--primaryColor-300)] h-screen w-full justify-center text-center items-center shadow-blue-400'>
      <form onSubmit={handleSubmit} className='bg-white border border-gray-300 rounded-lg p-6 w-96 space-y-4'>
        <div>
          <label htmlFor="email" className='block text-left mb-2 font-medium'>Email</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id='email'
            autoComplete="email"
            placeholder='Enter Email'
            className='w-full text-center p-2 border border-gray-300 rounded' 
            required 
          />
        </div>

        <div>
          <label htmlFor="password" className='block text-left mb-2 font-medium'>Password</label>
          <input 
            type="password"
            id='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Enter Your Password'
            autoComplete="current-password"
            className='w-full text-center p-2 border border-gray-300 rounded' 
            required
          />
        </div>

        {error && (
          <div className='text-red-500 text-sm text-center'>
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className='w-full bg-blue-500 text-white p-2 uppercase rounded-md cursor-pointer hover:bg-blue-600'
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default LoginUserPage