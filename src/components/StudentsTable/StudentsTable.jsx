import studentsData from "../../data/StudentsData";
import "./StudentsTable.css";
import { useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import Filters from "../Filters/Filters";

const StudentsTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredStudents = useMemo(() => {
    return studentsData.filter((student) =>
      Object.values(student)
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudents(filteredStudents.map((student) => student.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId],
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Out-Processing Initiated":
        return "status-pink";

      case "Pending Assignment":
        return "status-yellow";

      case "Waiting for Short Sheet QC":
        return "status-blue";

      case "Short Sheet QC Completed":
        return "status-purple";

      default:
        return "";
    }
  };

  return (
    <div className="students-data">
      <div className="students-data-header">
        <p className="students">
          <Icon icon="lucide:users" className="users-icon" />
          Students
        </p>
        <div className="options">
          <input
            type="text"
            placeholder="Search student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <div className="filter-icon" onClick={() => setShowFilters(true)}>
            <Icon icon="rivet-icons:filter" width={12} />
          </div>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header">
          <p className="active-student-count">
            Active Students ({filteredStudents.length})
          </p>

          <div className="action-buttons">
            <button className="action-btn short-sheet-btn">
              <span className="icon-wrapper short-sheet-icon">
                <Icon icon="mdi:file-document-outline" />
              </span>

              <span className="btn-text">Generate Short Sheet</span>
            </button>

            <button className="action-btn export-btn">
              <span className="icon-wrapper export-icon">
                <Icon icon="mdi:file-excel-outline" />
              </span>

              <span className="btn-text">Export to CSV</span>
            </button>

            <Icon icon="fe:expand" className="expand-button" />
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th className="checkbox-column">
                <input
                  type="checkbox"
                  checked={
                    filteredStudents.length > 0 &&
                    selectedStudents.length === filteredStudents.length
                  }
                  onChange={handleSelectAll}
                />
              </th>

              <th>Student ID</th>
              <th>Name</th>
              <th>TRS</th>
              <th>Rank</th>
              <th>AFSC</th>
              <th>Grad Date</th>
              <th>Gaining Location</th>
              <th>Gaining Passcode</th>
              <th>RNLTD</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td className="checkbox-column">
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student.id)}
                    onChange={() => handleSelectStudent(student.id)}
                  />
                </td>

                <td className="student-id">
                  {" "}
                  <Icon icon="mdi:play" width={14} />
                  {student.id}
                </td>

                <td>
                  {student.firstName} {student.lastName}
                </td>

                <td>{student.trs}</td>
                <td>{student.rank}</td>
                <td>{student.afsc}</td>
                <td>{student.gradDate}</td>
                <td>{student.gainingLocation}</td>
                <td>{student.gainingPasscode}</td>
                <td>{student.rnltd}</td>

                <td>
                  <span
                    className={`status-badge ${getStatusClass(student.status)}`}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Filters
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        studentsData={studentsData}
      />
    </div>
  );
};

export default StudentsTable;
