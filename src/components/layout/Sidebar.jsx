import Link from 'next/link';
import { LayoutDashboard, LineChart, Table, Settings, Users, Percent } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-card text-card-foreground p-4">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary">ADmyBRAND</h2>
      </div>
      <nav className="flex-1 space-y-2">
        <NavLink href="/" icon={<LayoutDashboard className="mr-2 h-5 w-5" />}>
          Dashboard
        </NavLink>
        <NavLink href="/reports" icon={<LineChart className="mr-2 h-5 w-5" />}>
          Reports
        </NavLink>
        <NavLink href="/data" icon={<Table className="mr-2 h-5 w-5" />}>
          Raw Data
        </NavLink>
        <NavLink href="/users" icon={<Users className="mr-2 h-5 w-5" />}>
          Users
        </NavLink>
        <NavLink href="/settings" icon={<Settings className="mr-2 h-5 w-5" />}>
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}

function NavLink({ href, icon, children }) {
  return (
    <Link href={href} className="flex items-center py-2 px-3 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-200">
      {icon}
      <span>{children}</span>
    </Link>
  );
}