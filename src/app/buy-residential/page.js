
import BuyResidentialsPage from "@/components/template/BuyResidentialsPage";
import connectDB from "@/utils/connectDB";
import Profile from "@/models/Profile";

async function BuyResidentials({ searchParams }) {
  try {
    await connectDB();

    const profiles = await Profile.find({ published: true })
      .select("-userId")
      .lean();

    const data = JSON.parse(JSON.stringify(profiles));

    const { category } = await searchParams;

    let finalData = data;

    if (category) {
      finalData = finalData.filter(
        (i) => i.category === category
      );
    }

    return <BuyResidentialsPage data={finalData} />;
  } catch (error) {
    console.log(error);
    return <h3>مشکلی پیش آمده است</h3>;
  }
}

export default BuyResidentials;
