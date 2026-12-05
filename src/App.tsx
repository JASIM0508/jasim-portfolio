import { useState } from 'react'
import Navbar, {
    NavBody, 
    NavItems, 
    MobileNav, 
    MobileNavHeader, 
    MobileNavMenu, 
    MobileNavToggle,
    NavbarLogo
} from './components/sections/Navbar'
import Switch from './components/reusable/Switch'
import Footer from './components/sections/Footer'
import Home from './pages/Home'
import { useTranslation } from 'react-i18next'
import JasimOSLoader from './components/sections/JasimOSLoader'


function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useTranslation();
  const navItems = [
    { name: t("navbar.about"), link: "#about" },
    { name: t("navbar.projects"), link: "#projects" },
    { name: t("navbar.contact"), link: "#contact" }
  ];
  return (
      <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <div aria-hidden={isLoading} inert={isLoading}>
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <Switch />
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle 
              isOpen={isOpen} 
              onClick={() => setIsOpen(!isOpen)} 
            />
          </MobileNavHeader>
          
          <MobileNavMenu 
            isOpen={isOpen}
          >
            {navItems.map((item, idx) => (
              <a 
                key={idx} 
                href={item.link}
                className="flex min-h-11 w-full items-center rounded-lg px-3 text-neutral-600 transition-colors hover:bg-blue-400/10 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 dark:text-neutral-300"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="mt-4 flex justify-center">
              <Switch />
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
        <main className="flex-grow ">
          <Home/>
        </main>
        <Footer />
        </div>
        {isLoading && <JasimOSLoader onComplete={() => setIsLoading(false)} />}
      </div>
  )
}

export default App
