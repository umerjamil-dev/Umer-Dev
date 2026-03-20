import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo1 from "@/assets/logo1.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    {
      label: "About",
      href: "/about",
      dropdown: [
        { label: "About Us", href: "/about" },
        { label: "Data Protection & Compliance", href: "/data-protection" },
      ],
    },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary-foreground/10">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 py-2 ">
        <Link to="/">
          <img src={logo1} className="h-10 w-160" alt="ProcessIQ Logo" />
        </Link>

        {/* Desktop View */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            item.dropdown ? (
              <div
                key={item.label}
                onMouseEnter={() => setHoverOpen(true)}
                onMouseLeave={() => setHoverOpen(false)}
                className="relative"
              >
                <DropdownMenu open={hoverOpen} onOpenChange={setHoverOpen}>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-md text-primary-foreground/80 hover:text-secondary transition-colors font-medium outline-none">
                    {item.label} <ChevronDown size={16} />
                  </DropdownMenuTrigger>
                  <AnimatePresence>
                    {hoverOpen && (
                      <DropdownMenuContent
                        forceMount
                        className="bg-primary border-primary-foreground/10 min-w-[200px]"
                        asChild
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          {item.dropdown.map((subItem) => (
                            <DropdownMenuItem key={subItem.label} asChild>
                              <Link
                                to={subItem.href}
                                className="text-primary-foreground/80 hover:text-secondary hover:bg-primary-foreground/5 cursor-pointer block px-4 py-2 text-sm"
                                onClick={() => setHoverOpen(false)}
                              >
                                {subItem.label}
                              </Link>
                            </DropdownMenuItem>
                          ))}
                        </motion.div>
                      </DropdownMenuContent>
                    )}
                  </AnimatePresence>
                </DropdownMenu>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="text-md text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
              >
                {item.label}
              </Link>
            )
          ))}
          <Link to="/get-started">
            <Button variant="secondary" size="sm">
              Get Started
            </Button>
          </Link>
        </div>

        <button className="md:hidden text-primary-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile View */}
      {open && (
        <div className="md:hidden bg-primary border-t border-primary-foreground/10 px-4 pb-4">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    onClick={() => setAboutOpen(!aboutOpen)}
                    className="flex items-center justify-between w-full py-3 text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
                  >
                    {item.label}
                    <ChevronDown size={18} className={`transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
                  </button>
                  {aboutOpen && (
                    <div className="pl-4 space-y-2 pb-2">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          to={subItem.href}
                          className="block py-2 text-sm text-primary-foreground/60 hover:text-secondary transition-colors"
                          onClick={() => {
                            setOpen(false);
                            setAboutOpen(false);
                          }}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.href}
                  className="block py-3 text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link to="/get-started" onClick={() => setOpen(false)}>
            <Button variant="secondary" size="sm" className="mt-2 w-full">
              Get Started
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
