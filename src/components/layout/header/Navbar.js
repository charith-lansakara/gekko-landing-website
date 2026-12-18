import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import useActiveLink from "@/hooks/useActiveLink";
import getNavItems from "@/libs/getNavItems";
import Link from "next/link";

const Navbar = ({ option, isStickyHeader }) => {
  const { isIndexPage, isInnerPage, isResumeBtn, headerType } = option;
  const makeActiveLink = useActiveLink();
  const navItems = getNavItems();
  const homeNav = makeActiveLink(navItems[0]);
  const pagesNav = makeActiveLink(navItems[1]);
  const serviceNav = makeActiveLink(navItems[2]);
  const portfolioNav = makeActiveLink(navItems[3]);
  const blogNav = makeActiveLink(navItems[4]);
  const contactNav = makeActiveLink(navItems[5]);
  const aboutNav = makeActiveLink(navItems[6]);

  return (
    <div
      className={`mainmenu ${
        (headerType === 3 || headerType == 4) && !isStickyHeader ? "menu-3" : ""
      }  d-lg-block d-none`}
      id={isStickyHeader ? "mainmenu" : "main-menu"}
    >
      <ul>
        <li className={homeNav?.isActive ? "current-menu-ancestor" : ""}>
          <Link href={homeNav?.path ? homeNav?.path : "#"}>
            {homeNav?.name}
          </Link>
        </li>
        <li>
          <Link href="/#pricing">Pricing</Link>
        </li>
        <li className={contactNav?.isActive ? "current-menu-ancestor" : ""}>
          <Link href={contactNav?.path ? contactNav?.path : "#"}>
            {contactNav?.name ? contactNav?.name : "Contact"}
          </Link>
        </li>

        <li className={aboutNav?.isActive ? "current-menu-ancestor" : ""}>
          <Link href={aboutNav?.path ? aboutNav?.path : "#"}>
            {aboutNav?.name ? aboutNav?.name : "About"}
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
