function Account() {
  return (
    <div className='container' style={{ padding: 0 }}>
      <div
        style={{
          padding: '20px',
          borderBottom: '1px solid #e5e5e5',
          fontSize: '22px',
          fontWeight: '600'
        }}
      >
        Account Settings
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <img
            src='https://i.pravatar.cc/100'
            alt='profile'
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%'
            }}
          />

          <div>
            <h3>Marry Doe</h3>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>
           <p
          style={{
            marginTop: '20px',
            lineHeight: '1.8',
            color: '#444'
          }}
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam
        </p>

        <hr
          style={{
            marginTop: '25px',
            border: '1px dashed #ddd'
          }}
        />
      </div>
    </div>
  )
}

export default Account