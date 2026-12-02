// importing external package
import { Routes, Route, Link, useLocation } from "react-router-dom";

import {
  Tabs,
  Input,
  ActionIcon,
  useMantineColorScheme,
  useComputedColorScheme,
} from "@mantine/core";

// importing internal package
import Dashboard from "./pages/dashboard";
import AddNote from "./pages/addnote";
import EditNote from "./pages/editNote";
import { useState, useEffect } from "react";

function App() {
  const location = useLocation();

  const [activeTab, setActiveTab] = useState(location.pathname || "");
  const [searchedInput, setSearchedInput] = useState("");
  const [debouncedInput, setDebouncedInput] = useState("");

  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  useEffect(() => {
    setActiveTab(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedInput(searchedInput);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchedInput]);

  return (
    <div>
      <div>
        <header className="header-container">
          <div>
            <h3 style={{ fontSize: 30 }}>Notes..</h3>
          </div>
          <div style={{ marginLeft: 80 }}>
            <Tabs value={activeTab} onChange={setActiveTab} variant="pills">
              <Tabs.List>
                <Tabs.Tab value="/" component={Link} to="/">
                  All your notes
                </Tabs.Tab>
                <Tabs.Tab value="/add" component={Link} to="/add">
                  Create a note
                </Tabs.Tab>
              </Tabs.List>
            </Tabs>
          </div>
          <div style={{ display: "flex", gap: 15 }}>
            <ActionIcon
              h={35}
              w={35}
              radius="md"
              onClick={() =>
                setColorScheme(
                  computedColorScheme === "light" ? "dark" : "light",
                )
              }
            >
              {computedColorScheme === "light" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="icon icon-tabler icons-tabler-outline icon-tabler-moon"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="icon icon-tabler icons-tabler-outline icon-tabler-sun"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
                  <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />
                </svg>
              )}
            </ActionIcon>
            <Input
              placeholder="Search by title..."
              w={250}
              radius="md"
              value={searchedInput}
              onChange={(e) => setSearchedInput(e.target.value)}
              leftSection={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="icon icon-tabler icons-tabler-outline icon-tabler-search"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                  <path d="M21 21l-6 -6" />
                </svg>
              }
            />
          </div>
        </header>
      </div>

      <main style={{ marginTop: 80, paddingBottom: 12 }}>
        <Routes>
          {/* route to the dashboard page */}
          <Route
            path="/"
            element={<Dashboard debouncedInput={debouncedInput} />}
          ></Route>
          {/* route to the addnote page */}
          <Route
            path="/add"
            element={<AddNote setActiveTab={setActiveTab} />}
          ></Route>
          <Route
            path="/edit/:id"
            element={<EditNote setActiveTab={setActiveTab} />}
          ></Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
