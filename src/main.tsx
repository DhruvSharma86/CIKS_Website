import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import './style.css'
import {Header} from './components/Header'
import {nav,centre} from './data/site'
function App(){return <div id="top"><a className="skip" href="#main">Skip to content</a><Header/><main id="main"><h1>{centre}</h1>{Object.entries(nav).map(([id,title])=><section key={id} id={id}><h2>{title}</h2></section>)}</main></div>}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
