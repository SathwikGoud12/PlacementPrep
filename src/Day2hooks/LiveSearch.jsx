import React, { useState, useMemo } from "react";

const itemsList = [
  "iPhone 14",
  "Samsung Galaxy S23",
  "MacBook Air M2",
  "Dell XPS 13",
  "Sony Headphones",
  "Apple Watch",
  "iPad Pro",
  "OnePlus 11",
  "Bluetooth Speaker",
  "Gaming Mouse"
];

const LiveSearch = () => {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    console.log("Filtering...");
    return itemsList.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <h2>Live Search Filter</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))
        ) : (
          <p>No results found</p>
        )}
      </ul>
    </div>
  );
};

export default LiveSearch;