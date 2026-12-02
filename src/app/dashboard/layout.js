import DashboardSidebar from "@/components/layout/DashboardSidebar";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import connectDB from "@/utils/connectDB";
import User from "@/models/User";

async function DashbordLayout({ children }) {
  const session = await getServerSession(authOptions);
  await connectDB();
  const user = await User.findOne({ email: session.user.email });
  console.log(user);
  if (!user) {
    <h3>مشکلی پیش آمده است</h3>;
  }

  if (!session) redirect("/signin");
  return <DashboardSidebar role={user.role} email={user.email}>{children}</DashboardSidebar>;
}

export default DashbordLayout;
