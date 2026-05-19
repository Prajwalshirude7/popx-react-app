import { useNavigate } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate()

  return (
    <div className='container'>
      <h1 className='title'>Create your PopX account</h1>

      <div className='input-group'>
        <label>Full Name*</label>
        <input type='text' placeholder='Marry Doe' />
      </div>

      <div className='input-group'>
        <label>Phone number*</label>
        <input type='text' placeholder='Marry Doe' />
      </div>

      <div className='input-group'>
        <label>Email address*</label>
        <input type='email' placeholder='Marry Doe' />
      </div>

      <div className='input-group'>
        <label>Password*</label>
        <input type='password' placeholder='Marry Doe' />
      </div>

      <div className='input-group'>
        <label>Company name</label>
        <input type='text' placeholder='Marry Doe' />
      </div>
       <div style={{ marginBottom: '30px' }}>
        <p style={{ marginBottom: '12px' }}>Are you an Agency?*</p>

        <div style={{ display: 'flex', gap: '20px' }}>
          <label>
            <input type='radio' name='agency' defaultChecked /> Yes
          </label>

          <label>
            <input type='radio' name='agency' /> No
          </label>
        </div>
      </div>

      <button
        className='btn-primary'
        style={{ position: 'absolute', bottom: '25px', left: '25px', width: 'calc(100% - 50px)' }}
        onClick={() => navigate('/account')}
      >
        Create Account
      </button>
    </div>
  )
}

export default Signup