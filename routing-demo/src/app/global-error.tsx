'use client'

function GlobalError() {
  return (
    <html lang='en'>
      <head>
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <title>Document</title>
      </head>
      <body>
        <div>
          <h2>
            Global Error - something went wrong
            <button
              onClick={() => {
                window.location.reload()
              }}
            >
              Refresh
            </button>
          </h2>
        </div>
      </body>
    </html>
  )
}
export default GlobalError
