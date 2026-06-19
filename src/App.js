import "./App.css";
import Filters from "./components/Filters/Filters";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import StudentsTable from "./components/StudentsTable/StudentsTable";


function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="content-wrapper">
          <section className="table-section">
            <StudentsTable />
          </section>

          
        </div>
      </main>
    </div>
  );
}

export default App;