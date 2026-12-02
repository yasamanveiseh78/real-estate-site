import DetailsPage from "@/components/template/DetailsPage";
import Profile from "@/models/Profile";
import connectDB from "@/utils/connectDB";

async function ProfileDetails({ params }) {
  const { profileId } = await params;

  await connectDB();

  const profile = await Profile.findOne({ _id: profileId });
  console.log(profile);

  if (!profile) return <h3>مشکلی پیش آمده است</h3>;

  return <DetailsPage data={profile} />;
}

export default ProfileDetails;

export const generateMetadata = async ({ params }) => {
  const { profileId } = await params;

  await connectDB();

  const profile = await Profile.findOne({ _id: profileId });

  if (!profile) {
    return {
      title: "آگهی یافت نشد",
    };
  }

  return {
    title: profile.title,
    description: profile.description,
    authors: { name: profile.realState },
    other: { mytag: "test meta tag" },
  };
};
