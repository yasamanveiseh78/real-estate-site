
import Link from "next/link";
import LogoutButton from "../module/LogoutButton";
import SidebarMenu from "./SidebarMenu";
import styles from "@/components/layout/DashboardSidebar.module.css";

function DashboardSidebar({ children, email, role }) {
  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <SidebarMenu email={email} role={role}>
          <Link href="/dashboard">حساب کاربری</Link>
          <Link href="/dashboard/my-profiles">آگهی های من</Link>
          <Link href="/dashboard/add">ثبت آگهی</Link>

          {role?.trim() === "ADMIN" ? (
            <Link href="/admin">در انتظار تایید</Link>
          ) : null}

          <LogoutButton />
        </SidebarMenu>
      </div>

      <div className={styles.main}>{children}</div>
    </div>
  );
}

export default DashboardSidebar;
