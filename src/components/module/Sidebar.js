
import Link from "next/link";
import { HiFilter } from "react-icons/hi";
import { categories } from "@/constants/srtings";
import styles from "@/components/module/Sidebar.module.css";

function Sidebar() {
  return (
    <div className={styles.container}>
      <p>
        <HiFilter />
        دسته بندی
      </p>

      <Link href="/buy-residential">همه</Link>

      {Object.keys(categories).map((query, i) => (
        <Link
          key={i}
          href={{
            pathname: "/buy-residential",
            query: { category: query },
          }}
        >
          {categories[query]}
        </Link>
      ))}
    </div>
  );
}

export default Sidebar;
