import { NavLink, useLocation } from "react-router-dom";

export default function SidebarItem({ icon, text, path = "/", tab, onClick }) {
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get("tab");

  // ✅ target url
  const to = tab ? `${path}?tab=${encodeURIComponent(tab)}` : path;

  // ✅ active if same pathname + (tab matches if provided)
  const isActiveCustom =
    location.pathname === path && (tab ? currentTab === tab : true);

  return (
    <NavLink
      to={to}
      end={!tab} // ✅ if no tab, exact match better
      onClick={onClick}
      className={() =>
        [
          "flex items-center gap-2 px-3 py-2 w-full rounded-md transition",
          isActiveCustom
            ? "bg-gradient-to-r from-[#F4F9FF] to-[#F8FAFC]  font-medium"
            : "hover:bg-gradient-to-r from-[#F4F9FF] to-[#F8FAFC] ",
        ].join(" ")
      }
    >
      <img src={icon} alt={text} className="w-5 h-5" />
      <span className="text-sm">{text}</span>
    </NavLink>
  );
}
