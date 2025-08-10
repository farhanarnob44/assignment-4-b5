"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  NavbarLogo,
  NavbarButton,

} from "@/components/ui/resizable-navbar";


export default function Navigation(){
  const navItems = [
    {
      name: "All Books",
      link: "/",
    },
    {
      name: "Add Books",
      link: "/addBooks",
    },
    {
      name: "Borrowing Books Summary",
      link: "/borrowBooksSummary",
    },
  ];



  return (
    <div className="relative bg-[#1D232A] w-full">
      <Navbar className="">

        <NavBody>
          <NavbarLogo />
          <NavItems className="text-black !important" items={navItems} />
          <div className="flex items-center gap-4">
            <NavbarButton variant="primary">Log In</NavbarButton>
          </div>
        </NavBody>


      </Navbar>
    </div>
  );
}
