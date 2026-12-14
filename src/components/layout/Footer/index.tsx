import logo from '@/assets/icons/cof/cof-it-horizontal-white.png'

// Components
import * as Components from './components'

function Footer() {

  return (
    <footer className="relative flex flex-col bg-neutral/40 mt-auto px-4 py-6 pb-12 md:px-0 md:pb-6 md:min-h-[24vh]">
      <div className="flex items-center justify-center gap-4 m-auto">
        <img src={logo} alt="City of Franklin Information Technology" className="w-48 lg:w-72 opacity-80 -translate-y-2" />
        <p className="text-neutral-content font-myriad lg:text-xl">© {new Date().getFullYear()}</p>
      </div>
      <Components.DocsBtn />
    </footer>
  )
}
export default Footer
