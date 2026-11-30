import styles from "@/components/module/ItemList.module.css"

function ItemList({data}) {
  return (
  <>
   {data.length ? (
          <ul>
            {data.map((amenities, index) => (
              <li key={index}>{amenities}</li>
            ))}
          </ul>
        ) : (
          <p>هیچ موردی ذکر نشده است</p>
        )}
  </>
  )
}

export default ItemList