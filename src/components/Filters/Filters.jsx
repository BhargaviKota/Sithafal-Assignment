import "./Filters.css";
import { Icon } from "@iconify/react";
import { useMemo } from "react";

const Filters = ({ showFilters, setShowFilters, studentsData }) => {

const filterConfig = [
    {
      label: "Calendar Year",
      key: "gradDate",
      type: "year",
    },
    {
      label: "Branch",
      key: "branch",
    },
    {
      label: "MTL",
      key: "mtl",
    },
    {
      label: "AFSC",
      key: "afsc",
    },
    {
      label: "Gaining PASCODE",
      key: "gainingPasscode",
    },
    {
      label: "RNLTD",
      key: "rnltd",
    },
    {
      label: "Status",
      key: "status",
    },
    {
      label: "Rank",
      key: "rank",
    },
    {
      label: "Gaining Location",
      key: "gainingLocation",
    },
    {
      label: "RNLTD Month",
      key: "rnltd",
      type: "month",
    },
    {
      label: "TRS",
      key: "trs",
    },
  ];

  const getOptions = (key, type) => {
    if (type === "year") {
      return [
        ...new Set(
          studentsData.map((student) =>
            new Date(student.gradDate).getFullYear(),
          ),
        ),
      ];
    }

    if (type === "month") {
      return [
        ...new Set(
          studentsData.map((student) =>
            new Date(student.rnltd).toLocaleString("default", {
              month: "long",
            }),
          ),
        ),
      ];
    }

    return [
      ...new Set(studentsData.map((student) => student[key]).filter(Boolean)),
    ].sort();
  };

  if (!showFilters) return null;
  return (
    <>
      <div className="filter-overlay" onClick={() => setShowFilters(false)} />

      <div className="filter-drawer">
        <div className="filter-header">
          <h3>Filters</h3>

          <button className="clear-filter-btn">
            <Icon icon="carbon:reset" width="16" />
            Clear All
          </button>

          <button className="close-btn" onClick={() => setShowFilters(false)}>
            <Icon icon="iconoir:cancel" width="20" />
          </button>
        </div>

        <div className="filter-body">
          {filterConfig.map((filter) => (
            <div className="filter-group" key={filter.label}>
              <label>{filter.label}</label>

              <select>
                <option value="">All</option>

                {getOptions(filter.key, filter.type).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Filters;
