import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/utils/connectDB";
import User from "@/models/User";
import Profile from "@/models/Profile";

export async function PATCH(req, context) {
  try {
    await connectDB();

    const { profileId } = await context.params;

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "لطفا وارد حساب کاربری خود شوید" },
        { status: 401 }
      );
    }

    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json(
        { error: "حساب کاربری یافت نشد" },
        { status: 404 }
      );
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "دسترسی محدود" },
        { status: 403 }
      );
    }

    const profile = await Profile.findById(profileId);

    if (!profile) {
      return NextResponse.json(
        { error: "آگهی یافت نشد" },
        { status: 404 }
      );
    }

    profile.published = true;
    await profile.save();

    return NextResponse.json(
      { message: "آگهی منتشر شد" },
      { status: 200 }
    );
  } catch (err) {
    console.log(err);

    return NextResponse.json(
      { error: "مشکلی در سرور رخ داده است" },
      { status: 500 }
    );
  }
}