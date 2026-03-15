import React from "react";
import "./components.css";

export const Navbar = ({ onNewTicket }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">🎫 Support Zone</div>
      </div>
      <div className="navbar-right">
        <ul className="menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#tickets">Tickets</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="new-ticket-btn" >
          + New Ticket
        </button>
      </div>
    </nav>
  );
};

export const Banner = ({ inProgress, resolved }) => {
  return (
    <section className="banner">
      <div className="banner-content">
        <h1>Customer Support Dashboard</h1>
        <p>Manage and track customer support tickets efficiently</p>
      </div>
      <div className="banner-stats">
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">{inProgress}</p>
        </div>
        <div className="stat-card">
          <h3>Resolved</h3>
          <p className="stat-number">{resolved}</p>
        </div>
      </div>
    </section>
  );
};

export const TicketCard = ({ ticket, onSelectTicket }) => {
  const priorityClass = `priority-${ticket.priority.toLowerCase()}`;

  return (
    <div className="ticket-card" onClick={() => onSelectTicket(ticket)}>
      <div className="card-header">
        <h3>{ticket.title}</h3>
        <span className={`priority-badge ${priorityClass}`}>
          {ticket.priority}
        </span>
      </div>
      <p className="card-description">{ticket.description}</p>
      <div className="card-footer">
        <p><strong>Customer:</strong> {ticket.customer}</p>
        <p><strong>Created:</strong> {ticket.createdAt}</p>
      </div>
    </div>
  );
};

export const TaskStatus = ({ tasks, onCompleteTask, onRemoveTask }) => {
  return (
    <div className="task-status">
      <h2>Current Tasks</h2>
      {tasks.length === 0 ? (
        <p className="empty-message">No tasks selected. Click on a ticket to add it here.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task.id} className="task-item">
              <div className="task-info">
                <h4>{task.title}</h4>
                <p className="task-customer">Customer: {task.customer}</p>
              </div>
              <div className="task-actions">
                <button
                  className="complete-btn"
                  onClick={() => onCompleteTask(task)}
                >
                  ✓ Complete
                </button>
                {/* <button
                  className="remove-btn"
                  onClick={() => onRemoveTask(task.id)}
                >
                  ✕
                </button> */}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About Us</h4>
          <p>Providing excellent customer support since 2024</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#help">Help Center</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@supportzone.com</p>
          <p>Phone: +1 (800) 123-4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Customer Support Zone. All rights reserved.</p>
      </div>
    </footer>
  );
};
