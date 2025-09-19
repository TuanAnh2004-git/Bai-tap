import React from "react";

const TaskTabs = ({ filter, onChangeFilter }) => {
  const tabs = ["Tất cả", "Đã hoàn thành", "Chưa hoàn thành"];

  return (
    <ul className="nav nav-tabs mb-4 pb-2">
      {tabs.map((tab) => (
        <li className="nav-item" role="presentation" key={tab}>
          <button
            className={`nav-link ${filter === tab ? "active" : ""}`}
            onClick={() => onChangeFilter(tab)}
          >
            {tab}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TaskTabs;
