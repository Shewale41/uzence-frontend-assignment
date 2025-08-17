import React, { useState, ChangeEvent } from 'react';
import { InputField } from './Components/InputField';
import { DataTable } from './Components/DataTable';

const App = () => {
  const [inputValue, setInputValue] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  // Mock data for the DataTable
  const demoData = [
    { id: 1, name: 'Alice', age: 24, country: 'USA' },
    { id: 2, name: 'Bob', age: 30, country: 'Canada' },
    { id: 3, name: 'Charlie', age: 28, country: 'UK' },
    { id: 4, name: 'Diana', age: 22, country: 'Germany' },
    { id: 5, name: 'Eva', age: 35, country: 'Japan' },
  ];

  const demoColumns = [
    { key: 'id', title: 'ID' },
    { key: 'name', title: 'Name', sortable: true },
    { key: 'age', title: 'Age', sortable: true },
    { key: 'country', title: 'Country', sortable: true },
  ];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    // Simple validation
    if (e.target.value.length < 3) {
      setIsInvalid(true);
    } else {
      setIsInvalid(false);
    }
  };

  const handleFetchData = () => {
    setDataLoading(true);
    setTimeout(() => {
      setDataLoading(false);
    }, 2000); // Simulate a network request
  };

  return (
    <div className="flex flex-col items-center p-8 bg-white dark:bg-gray-800 min-h-screen">
      <div className="prose dark:prose-invert max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-center text-blue-500 mb-2">Uzence Design Studio Assignment</h1>
        <p className="text-center text-gray-600 dark:text-gray-300">A demonstration of the InputField and DataTable components.</p>
      </div>

      <div className="w-full max-w-4xl space-y-12">
        {/* InputField Demo Section */}
        <section className="p-8 bg-gray-100 dark:bg-gray-900 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-200">1. InputField Component</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Outlined variant */}
            <InputField
              label="Username"
              placeholder="Enter your username"
              value={inputValue}
              onChange={handleInputChange}
              helperText="Must be at least 3 characters."
              invalid={isInvalid}
              errorMessage="Username is too short."
              showClearButton
            />
            {/* Filled variant */}
            <InputField
              label="Email"
              variant="filled"
              placeholder="Enter your email"
            />
            {/* Ghost variant */}
            <InputField
              label="Search"
              variant="ghost"
              placeholder="Search something..."
              showClearButton
            />
            {/* Sizes and password toggle */}
            <InputField
              label="Password (sm)"
              type="password"
              size="sm"
            />
            <InputField
              label="Password (md)"
              type="password"
              size="md"
            />
            <InputField
              label="Password (lg)"
              type="password"
              size="lg"
            />
            {/* Disabled and loading states */}
            <InputField label="Disabled Input" disabled value="Cannot edit" />
            <InputField label="Loading Input" placeholder="Loading..." disabled />
          </div>
        </section>

        {/* DataTable Demo Section */}
        <section className="p-8 bg-gray-100 dark:bg-gray-900 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-200">2. DataTable Component</h2>
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleFetchData}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition-colors duration-200"
              >
                Simulate Loading
              </button>
            </div>
            <DataTable
              data={demoData}
              columns={demoColumns}
              selectable
              loading={dataLoading}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;