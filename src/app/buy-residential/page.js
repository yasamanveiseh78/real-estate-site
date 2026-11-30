
import BuyResidentialsPage from "@/components/template/BuyResidentialsPage";

async function BuyResidentials({ searchParams }) {
  const res = await fetch("http://localhost:3000/api/profile", {
    cache: "no-store",
  });

  const data = await res.json();

  if (data.error) return <h3>مشکلی پیش آمده است</h3>;

  const { category } = await searchParams;

  let finalData = data.data;

  if (category) {
    finalData = finalData.filter(
      (i) => i.category === category
    );
  }

  return <BuyResidentialsPage data={finalData} />;
}

export default BuyResidentials;
