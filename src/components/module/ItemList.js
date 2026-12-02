import styles from "@/components/module/ItemList.module.css";

function ItemList({ data }) {
  return (
    <>
      {data.length ? (
        <ul className={styles.list}>
          {data.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>هیچ موردی ذکر نشده است</p>
      )}
    </>
  );
}

export default ItemList;