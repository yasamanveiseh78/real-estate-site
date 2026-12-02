import connectDB from "@/utils/connectDB";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import User from "@/models/User";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import AdminPage from "@/components/template/AdminPage";
import Profile from "@/models/Profile";

export const metadata = {
  title: "Real Estate | پنل ادمین",
};

async function Admin() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/signin");

  await connectDB();

  const user = await User.findOne({ email: session.user.email });

  if (!user || user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const profiles = await Profile.find({ published: false });

  return (
    <DashboardSidebar role={user.role} email={user.email}>
      <AdminPage profiles={profiles} />
    </DashboardSidebar>
  );
}

export default Admin; 