import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Navbar, Banner, TicketCard, TaskStatus, Footer } from "./components/Components.jsx";
import { ticketsData } from "./data/ticketData.jsx";
import './App.css';

function App() {
  const [availableTickets, setAvailableTickets] = useState(ticketsData);
  const [tasksInProgress, setTasksInProgress] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  const handleNewTicket = () => {
    toast.info("Navigate to create a new ticket (feature for future implementation)", {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  const handleSelectTicket = (ticket) => {
    // Check if ticket is already in tasks
    if (tasksInProgress.find((t) => t.id === ticket.id)) {
      toast.warning("This ticket is already in your task list!", {
        position: "bottom-right",
        autoClose: 3000,
      });
      return;
    }

    // Remove from available tickets and add to tasks
    setAvailableTickets(availableTickets.filter((t) => t.id !== ticket.id));
    setTasksInProgress([...tasksInProgress, ticket]);

    toast.success(`✓ "${ticket.title}" added to tasks!`, {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  const handleCompleteTask = (task) => {
    // Remove from tasks and add to resolved
    setTasksInProgress(tasksInProgress.filter((t) => t.id !== task.id));
    setResolvedTickets([...resolvedTickets, task]);

    toast.success(`✓ "${task.title}" marked as resolved!`, {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  const handleRemoveTask = (taskId) => {
    const task = tasksInProgress.find((t) => t.id === taskId);
    
    // Remove from tasks and add back to available
    setTasksInProgress(tasksInProgress.filter((t) => t.id !== taskId));
    setAvailableTickets([...availableTickets, task]);

    toast.info(`"${task.title}" removed from tasks`, {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  return (
    <div className="app">
      <Navbar onNewTicket={handleNewTicket} />
      <Banner inProgress={tasksInProgress.length} resolved={resolvedTickets.length} />
      
      <div className="main-content">
        <div>
          <h2 className="section-title">Available Tickets</h2>
          <div className="tickets-container">
            {availableTickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onSelectTicket={handleSelectTicket}
              />
            ))}
            {availableTickets.length === 0 && (
              <p className="empty-message" style={{ gridColumn: "1 / -1" }}>
                All tickets are being worked on! Great job! 🎉
              </p>
            )}
          </div>

          {/* {resolvedTickets.length > 0 && (
            <div className="resolved-section">
              <h2>✓ Resolved Tickets ({resolvedTickets.length})</h2>
              <div className="resolved-list">
                {resolvedTickets.map((ticket) => (
                  <div key={ticket.id} className="resolved-item">
                    <h4>{ticket.title}</h4>
                    <p>Customer: {ticket.customer}</p>
                  </div>
                ))}
              </div>
            </div>
          )} */}
        </div>

        <TaskStatus
          tasks={tasksInProgress}
          onCompleteTask={handleCompleteTask}
          onRemoveTask={handleRemoveTask}
        />
      </div>

      <Footer />

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
