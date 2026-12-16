import React, { useState } from "react";
const products = [
  
  // Pooja Ghee Products
  {
    id: 3,
    name: "Puja Ghee Yellow for Diya & Daily Puja",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop1.png",
    amazonUrl: "https://www.amazon.in/Lasting-Fragrance-Premium-Non-Edible-Festival/dp/B0H339PBLQ/ref=sr_1_1?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797401613&sr=8-1&th=1",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 4,
    name: "Yellow Pooja Ghee for Diya Lighting & Daily Puja,",
    category: "Pooja Ghee",
    size: "2 L",
    image: "/img/product/Shop2.png",
    amazonUrl: "https://www.amazon.in/Yellow-Ghee-Diya-Non-Edible-1000/dp/B0H5C1LVCL/ref=sr_1_2?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797401613&sr=8-2",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 5,
    name: "Rukman Premium White Puja Ghee for Diya & Daily Pooja",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop3.png",
    amazonUrl: "https://www.amazon.in/Premium-Lasting-Fragrance-Non-Edible-Festivals/dp/B0H34RC81S/ref=sr_1_3?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-3&th=1",
    flipkartUrl: "https://www.flipkart.com/rukman-white-puja-ghee-1l/p/itmfa3e77a61641a?pid=HAIHH3EFKZWHV574&lid=LSTHAIHH3EFKZWHV574EK419K&marketplace=FLIPKART&store=bro&srno=b_1_2&otracker=browse&fm=organic&iid=e9e41094-3946-436c-849d-7150501a4c5e.HAIHH3EFKZWHV574.SEARCH&ppt=browse&ppn=browse&ssid=m1iyglny5s0000001797402504546&ov_redirect=true&ov_redirect=true",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 6,
    name: "RUKMAN Bella Fragrance Pooja Ghee for Diya Lighting",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop4.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Bella-Fragrance-Pooja-Lighting/dp/B0HPFTYQX1/ref=sr_1_4?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-4",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
   {
    id: 7,
    name: "RUKMAN Bella Fragrance Pooja Ghee Combo ",
    category: "Pooja Ghee",
    size: "2, 2000 ML",
    image: "/img/product/Shop5.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Bella-Pooja-Ghee-Combo/dp/B0H61YX5PP/ref=sr_1_5?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-5",
    flipkartUrl: "https://www.flipkart.com/rukman-puja-ghee-bella-fragrance-combo-2/p/itm498e0449d595f?pid=HAIHNUQ7FDVAMZEW&lid=LSTHAIHNUQ7FDVAMZEWLGASWE&marketplace=FLIPKART&store=bro&srno=b_1_9&otracker=browse&fm=organic&iid=e9e41094-3946-436c-849d-7150501a4c5e.HAIHNUQ7FDVAMZEW.SEARCH&ppt=browse&ppn=browse&ssid=m1iyglny5s0000001797402504546&ov_redirect=true&ov_redirect=true",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
   {
    id: 8,
    name: "Puja Ghee Yellow for Diya & Daily Puja",
    category: "Pooja Ghee",
    size: "500 ML",
    image: "/img/product/Shop6.png",
    amazonUrl: "https://www.amazon.in/Lasting-Fragrance-Premium-Non-Edible-Festival/dp/B0H33981DX/ref=sr_1_6?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-6&th=1",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 9,
    name: "RUKMAN Chandan Fragrance Pooja Ghee",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop7.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Chandan-Fragrance-Pooja-Ghee/dp/B0HGLJYMC1/ref=sr_1_7?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-7",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 10,
    name: "RUKMAN Rose Fragrance Pooja Ghee ",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop8.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Rose-Fragrance-Pooja-Litre/dp/B0HJV391QG/ref=sr_1_8?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-8",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 11,
    name: "RUKMAN Pooja Ghee for Diya Lighting",
    category: "Pooja Ghee",
    size: "500 ml",
    image: "/img/product/Shop9.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Fragrance-Non-Edible-Festivals-Alternative/dp/B0H7KJ5V1S/ref=sr_1_9?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-9&th=1",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
   {
    id: 12,
    name: "Puja Ghee for Diya & Daily Puja",
    category: "Pooja Ghee",
    size: "500 ml",
    image: "/img/product/Shop10.png",
    amazonUrl: "-Non-Edible-Festival/dp/B0H32YMCC1/ref=sr_1_10?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 13,
    name: "RUKMAN Mogra Fragrance Pooja Ghee",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop11.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Fragrance-Lighting-Non-Edible-Festivals/dp/B0H7K3Q5QV/ref=sr_1_11?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-11&th=1",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 14,
    name: "Puja Ghee for Diya & Daily Puja",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop12.png",
    amazonUrl: "https://www.amazon.in/Fragrance-Lasting-Non-Edible-Spiritual-Festivals/dp/B0H2BJ6QTZ/ref=sr_1_12?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-12&th=1",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 15,
    name: "RUKMAN Lavender Fragrance Pooja Ghee ",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop13.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Lavender-Pooja-Ghee-Non-Edible/dp/B0HC3YJ8T8/ref=sr_1_13?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-13&th=1",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 16,
    name: "RUKMAN Premium Pooja Ghee",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop14.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Pooja-Ghee-Lily-Fragrance/dp/B0HHSB37JW/ref=sr_1_14?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-14",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
   {
    id: 17,
    name: "RUKMAN Yellow Havan Ghee ",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop15.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Agnihotra-Religious-Ceremonies-Traditional/dp/B0HGLCRCRP/ref=sr_1_15?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-15",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
  {
    id: 18,
    name: "RUKMAN Yellow Pooja Ghee  ",
    category: "Pooja Ghee",
    size: "1 L",
    image: "/img/product/Shop16.png",
    amazonUrl: "https://www.amazon.in/RUKMAN-Yellow-Traditional-Religious-Non-Edible/dp/B0HGLLJ1X8/ref=sr_1_16?dib=eyJ2IjoiMSJ9.putuTZGFJkdQoBw5oZ9fkFRO8EwluKEa0g8fxJa1yNLqDzfIM4ii_vuSLzk7nQBib5U97yTuuYK-MJhhISrfQEx1qTkBs9ojBTcaUPxHqdFZrK-3UMZyjccl1CcmffGE1eTt59t7yV4IHzLdXQZYm5xy90u9QMWAYQLogvDaiezg0poBuO64quLAQnqEY3Ur38ACCBNzBbnKRJrE-eybkVC-hit85fHZsNIr8fX49GA.kC7GNJYnmNwBKjZAsIu8ORclK123wC_HWkQfVt7AtvE&dib_tag=se&keywords=RUKMAN&qid=1797403489&sr=8-16",
    flipkartUrl: "https://www.flipkart.com/festive-decor-gifting/~cs-si3g0ko0a4/pr?sid=bro&collection-tab-name=Festive%20Decor%20%26%20Gifting&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7ImJyYW5kU3RvcmVJZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJicmFuZFN0b3JlSWQiLCJpbmZlcmVuY2VUeXBlIjoiUVVFUlkiLCJ2YWx1ZSI6IkJSQldSSDVCMkVTVyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sImJyYW5kU3RvcmUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiYnJhbmRTdG9yZSIsImluZmVyZW5jZVR5cGUiOiJRVUVSWV9UWVBFIiwidmFsdWUiOiJ0cnVlIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwic291cmNlQ29udGVudFR5cGUiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5Ijoic291cmNlQ29udGVudFR5cGUiLCJpbmZlcmVuY2VUeXBlIjoiU0NUIiwidmFsdWUiOiJBRCIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX19fX0%3D&nnc=H32SPR6A879K_AD",
    meeshoUrl: "https://www.meesho.com/RUKMANGHEE?ms=2&page=3&source=profile&entry=header&screen=Meri+Shop",
  },
];

const categories = [
  // "All Products",
  
  "Pooja Ghee",
];

const marketplaceOptions = [
  {
    name: "Amazon",
    key: "amazonUrl",
    className: "amazon-btn",
  },
  {
    name: "Flipkart",
    key: "flipkartUrl",
    className: "flipkart-btn",
  },
  {
    name: "Meesho",
    key: "meeshoUrl",
    className: "meesho-btn",
  },
];

const getValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
};
const Shop = () => {
   const [activeCategory, setActiveCategory] =
    useState("All Products");

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      activeCategory === "All Products" ||
      product.category === activeCategory;

    const matchSearch = `${product.name} ${product.size}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <>
       {/* Contact Banner Section Start */}

<section className="sb-contact-banner">

  <picture>

    {/* Mobile Banner Image */}

    <source
      media="(max-width: 767px)"
      srcSet="/img/Shop-mb-banner.png"
    />

    {/* Desktop Banner Image */}

    <img
      src="/img/Shop-banner.png"
      alt="Shri Balaji Food Product - Contact Us"
      className="sb-contact-banner-image"
      loading="eager"
      fetchPriority="high"
    />

  </picture>

</section>

{/* Contact Banner Section End */}
  <section className="shop-page">
      <div className="shop-container">

        {/* Heading */}
        <div className="shop-heading">
          <h1>Shop Our Products</h1>
          <p>
            Explore our pooja ghee essentials.
          </p>
        </div>

        {/* Category and Search */}
        <div className="shop-toolbar">
          <div className="shop-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                className={
                  activeCategory === category
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="shop-search">
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Product Count */}
        <p className="product-count" aria-live="polite">
          {filteredProducts.length} Products
        </p>

        {/* Product Cards */}
        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <div className="shop-card" key={product.id}>

              {/* Product Image */}
              <div className="shop-image">
                <img
                  src={product.image}
                  alt={`${product.name} ${product.size}`}
                  loading="lazy"
                />
              </div>

              {/* Product Information */}
              <div className="shop-content">
                <span className="product-size">
                  {product.size}
                </span>

                <h3>{product.name}</h3>

                {product.category === "Pooja Ghee" && (
                  <p className="product-use">
                    For pooja only · Not for edible use
                  </p>
                )}

                <p className="product-price">
                  Check latest price
                </p>

                {/* Marketplace Buttons */}
                <div className="marketplace-buttons">
                  {marketplaceOptions.map((market) => {
                    const listingUrl = getValidUrl(
                      product[market.key]
                    );

                    const searchUrl =
                      market.name === "Amazon"
                        ? `https://www.amazon.in/s?k=${encodeURIComponent(
                            product.name + " " + product.size
                          )}`
                        : "";

                    const url = listingUrl || searchUrl;

                    return url ? (
                      <a
                        key={market.key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`market-btn ${market.className}`}
                      >
                        {market.name === "Amazon"
                          ? listingUrl
                            ? "Buy on Amazon"
                            : "Find on Amazon"
                          : market.name}

                        <span>↗</span>
                      </a>
                    ) : (
                      <button
                        key={market.key}
                        type="button"
                        className={`market-btn ${market.className}`}
                        disabled
                      >
                        {market.name}
                        <small>Unavailable</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Product Found */}
        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>No Products Found</h3>
            <p>Try a different search or category.</p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Products");
              }}
            >
              Show All Products
            </button>
          </div>
        )}

        <p className="shop-footer-note">
          Orders, delivery and returns are handled by
          the selected marketplace.
        </p>

      </div>
    </section>
    </>
  )
}

export default Shop
