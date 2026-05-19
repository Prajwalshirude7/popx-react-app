import { useNavigate } from 'react-router-dom'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div className='container' style={{display:'flex',flexDirection:'column',justifyContent:'flex-end'}}>
      <div>
        <h1 className='title'>Welcome to PopX</h1>

        <p className='subtitle'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <button
          className='btn-primary'
          onClick={() => navigate('/signup')}
        >
          Create Account
        </button>

        <br />
        <br />

        <button
          className='btn-secondary'
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
      </div>
  )
}

export default Welcome