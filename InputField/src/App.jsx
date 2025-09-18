import InputField from "./components/InputField";
import { useState } from "react";

export default function App() {
  const [username, setUsername] = useState("");
  const [search, setSearch] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="p-6 space-y-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      <InputField
        label="Username"
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        helperText="This will be your login ID"
        variant="outlined"
        size="md"
        theme="light"
      />

      <InputField
        label="Password"
        placeholder="Enter password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        invalid
        errorMessage="Password is too short"
        variant="outlined"
        size="lg"
        theme="light"
      />

      <InputField
        label="Search"
        placeholder="Search something..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        variant="ghost"
        size="sm"
        theme="light"
      />

      <InputField
        label="Loading Example"
        placeholder="Fetching data..."
        loading
        variant="outlined"
        theme="dark"
      />
    </div>
  );
}
