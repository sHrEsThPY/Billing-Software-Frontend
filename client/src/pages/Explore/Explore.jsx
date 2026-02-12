import React from "react";
import styles from "./Explore.module.css"; // CSS module import

const Explore = () => {
  return (
    <div className={`${styles.exploreContainer} text-light`}>
      {/* Left Column */}
      <div className={styles.leftColumn}>
        <div className={styles.firstRow}>Categories</div>

        <hr className={styles.horizontalLine} />

        <div className={styles.secondRow}>Items</div>
      </div>

      {/* Right Column */}
      <div className={`${styles.rightColumn} d-flex flex-column`}>
        <div className={styles.customerFormContainer}>Customer Form</div>

        <hr className="my-3 text-light" />

        <div className={styles.cartItemsContainer}>Cart Items</div>
        <div className={styles.cartSummaryContainer}>Cart Summary</div>
      </div>
    </div>
  );
};

export default Explore;
