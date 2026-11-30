import { BiCalendarCheck} from "react-icons/bi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { SiHomebridge } from "react-icons/si";
import { AiOutlinePhone } from "react-icons/ai";
import ItemList from "@/components/module/ItemList";
import ShareButton from "@/components/module/ShareButton";
import Title from "@/components/module/Title";
import { e2p, sp } from "@/utils/replaceNumber";
import { icons } from "@/constants/icons";
import { categories } from "@/constants/srtings";
import styles from "@/components/template/DetailsPage.module.css";

function DetailsPage({
  data: { title, location, description, amenities, rules,realStat,phone,price,category,constructionDate }
}) {
 

  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <h1>{title}</h1>
        <span>
          <HiOutlineLocationMarker />
          {location}
        </span>

        <div className={styles.section}>
          <Title>توضیحات</Title>
          <p>{description}</p>
        </div>

        <div className={styles.section}>
          <Title>امکانات</Title>
          <ItemList data={amenities} />
        </div>

        <div className={styles.section}>
          <Title>قوانین</Title>
          <ItemList data={rules} />
        </div>
      </div>
      <div className={styles.sidebar}>
        <div className={styles.realState}>
          <SiHomebridge/>
          <p>املاک{realStat}</p>
          <span><AiOutlinePhone/>{e2p(phone)}</span>
        </div>
        <ShareButton/>
        <div className={styles.price}>
          <p>
            {icons[category]}{categories[category]}
          </p>
          <p>{sp(price)} تومان</p>
          <p>
            <BiCalendarCheck/>
            {new Date(constructionDate).toLocaleDateString("fa-IR")}
          </p>
        </div>
      </div>

    </div>
  );
}

export default DetailsPage;
