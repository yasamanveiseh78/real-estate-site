import connectDB from "@/utils/connectDB";
import { getServerSession } from "next-auth";
import React, { Children } from "react";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect, Redirect } from "next/navigation";
import User from "@/models/User";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import AdminPage from "@/components/template/AdminPage";
import Profile from "@/models/Profile";

async function Admin() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session) Redirect("/sighin");
  const user = await User.findOne({ email: session.user.email });
  if (user.role !== "ADMIN") redirect("/dashboard");
  const profiles=await Profile.find({published:false})
  return (
    <DashboardSidebar role={user.role} email={user.email}>
      <AdminPage profiles={profiles}/>
    </DashboardSidebar>
  );
}

export default Admin;
