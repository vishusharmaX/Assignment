import React, { useEffect, useState } from "react";
// useNavigate is not used in this updated version but keeping it for potential future use.
// import { useNavigate } from 'react-router-dom';

// --- Helper Components for the Table ---

// Component for the status indicator dot and text
const StatusIndicator = ({ status }) => {
  const statusClasses = {
    Active: "bg-green-100 text-green-800",
    Suspended: "bg-red-100 text-red-800",
    Inactive: "bg-gray-100 text-gray-800",
  };
  const dotClasses = {
    Active: "bg-green-500",
    Suspended: "bg-red-500",
    Inactive: "bg-gray-500",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[status]}`}
    >
      <span
        className={`w-2 h-2 mr-2 rounded-full ${dotClasses[status]}`}
      ></span>
      {status}
    </span>
  );
};

// Component for the action buttons (Settings and Delete)
const ActionButtons = ({ memberId, onDelete, onSettings }) => {
  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={() => onSettings(memberId)}
        className="text-blue-500 hover:text-blue-700 transition-colors"
      >
        {/* Settings Icon SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0L8.21 5.15c-.5.38-1.02.7-1.58 1.02L4.99 6.01c-1.56-.38-2.98.98-2.6 2.54l.56 2.24c.24.96.24 1.98 0 2.94l-.56 2.24c-.38 1.56.98 2.98 2.54 2.6l1.64-.4c.56.32 1.08.64 1.58 1.02l.3 1.98c.38 1.56 2.6 1.56 2.98 0l.3-1.98c.5-.38 1.02-.7 1.58-1.02l1.64.4c1.56.38 2.98-.98 2.6-2.54l-.56-2.24a5.53 5.53 0 000-2.94l.56-2.24c.38-1.56-.98-2.98-2.54-2.6l-1.64.4c-.56-.32-1.08-.64-1.58-1.02L11.49 3.17zm-1.49 9.33a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <button
        onClick={() => onDelete(memberId)}
        className="text-red-500 hover:text-red-700 transition-colors"
      >
        {/* Delete Icon SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
};

// --- Main Dashboard Component ---

const Dashboard = () => {
  // const navigate = useNavigate(); // Keep for navigation logic
  const [user, setUser] = useState({ name: "Admin" }); // Mock user for display

  // Sample user data is now used as the initial state
  const initialUserData = [
    {
      id: 1,
      name: "Michael Holz",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=MH",
      dateCreated: "04/10/2013",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Paula Wilson",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=PW",
      dateCreated: "05/08/2014",
      role: "Publisher",
      status: "Active",
    },
    {
      id: 3,
      name: "Antonio Moreno",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=AM",
      dateCreated: "11/05/2015",
      role: "Publisher",
      status: "Suspended",
    },
    {
      id: 4,
      name: "Mary Saveley",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=MS",
      dateCreated: "06/09/2016",
      role: "Reviewer",
      status: "Active",
    },
    {
      id: 5,
      name: "Martin Sommer",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=MS",
      dateCreated: "12/08/2017",
      role: "Moderator",
      status: "Inactive",
    },
    // Add more users to test pagination
    {
      id: 6,
      name: "Howard G.",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=HG",
      dateCreated: "01/15/2018",
      role: "Reviewer",
      status: "Active",
    },
    {
      id: 7,
      name: "Jane Doe",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=JD",
      dateCreated: "03/22/2019",
      role: "Publisher",
      status: "Active",
    },
    {
      id: 8,
      name: "John Smith",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=JS",
      dateCreated: "07/30/2020",
      role: "Moderator",
      status: "Inactive",
    },
    {
      id: 9,
      name: "Peter Jones",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=PJ",
      dateCreated: "10/05/2021",
      role: "Admin",
      status: "Suspended",
    },
    {
      id: 10,
      name: "Mary Jane",
      avatar: "https://placehold.co/40x40/EFEFEF/333333?text=MJ",
      dateCreated: "12/12/2022",
      role: "Reviewer",
      status: "Active",
    },
  ];

  const [members, setMembers] = useState(initialUserData);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    // This effect can be used for fetching data from an API in a real application
  }, []);

  // --- Event Handlers ---

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleDelete = (memberId) => {
    // NOTE: In a real app, a confirmation modal is recommended before deleting.
    const updatedMembers = members.filter((member) => member.id !== memberId);
    setMembers(updatedMembers);

    // Adjust current page if the last item on a page is deleted
    const newTotalPages = Math.ceil(updatedMembers.length / itemsPerPage);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    } else if (updatedMembers.length === 0) {
      setCurrentPage(1);
    }
  };

  const handleSettings = (memberId) => {
    // This would typically open a modal or navigate to an settings page
    alert(`Settings clicked for member ID: ${memberId}`);
  };

  // --- Pagination Logic ---

  const totalPages = Math.ceil(members.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMembers = members.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Generate page numbers for the pagination control
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
            </div>
            <div className="flex items-center">
              {user && (
                <span className="text-gray-600 mr-4">Welcome, {user.name}</span>
              )}
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-10">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <div className="px-6 py-4">
              <h2 className="text-2xl font-bold text-gray-900">Members</h2>
              <p className="text-gray-600 mt-1">
                Manage your team members and their account permissions.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      #
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Name
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Date Created
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Role
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {member.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        <div className="flex items-center">
                          <img
                            className="h-10 w-10 rounded-full mr-4"
                            src={member.avatar}
                            alt={`${member.name}'s avatar`}
                          />
                          <span className="font-medium">{member.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {member.dateCreated}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {member.role}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <StatusIndicator status={member.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <ActionButtons
                          memberId={member.id}
                          onDelete={handleDelete}
                          onSettings={handleSettings}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* --- Functional Pagination UI --- */}
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-medium">{indexOfFirstItem + 1}</span> to{" "}
                <span className="font-medium">
                  {indexOfLastItem > members.length
                    ? members.length
                    : indexOfLastItem}
                </span>{" "}
                of <span className="font-medium">{members.length}</span> results
              </p>
              {totalPages > 1 && (
                <div className="flex items-center space-x-1">
                  <button
                    onClick={handlePreviousPage}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  {pageNumbers.map((number) => (
                    <button
                      key={number}
                      onClick={() => handlePageChange(number)}
                      className={`px-3 py-1 border rounded-md text-sm ${
                        currentPage === number
                          ? "border-blue-500 bg-blue-500 text-white"
                          : "border-gray-300 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {number}
                    </button>
                  ))}
                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
