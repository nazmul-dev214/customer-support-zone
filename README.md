# Customer Support Zone - Ticket System

A modern, responsive React-based Customer Support Zone designed to manage and track customer support tickets efficiently. This application features a beautiful UI with status management, real-time notifications, and a comprehensive ticket tracking system.

## 🚀 Features

- **Responsive Design**: Fully responsive for mobile, tablet, and desktop devices
- **Ticket Management**: Display and manage customer support tickets in an organized card layout
- **Status Tracking**: Real-time updates for ticket status (In Progress, Resolved)
- **Task Management**: Move tickets between open and in-progress states
- **Resolved Tickets List**: Track completed tickets with completion count
- **Toast Notifications**: Beautiful, non-intrusive notifications using React-Toastify
- **Modern UI**: Gradient banners, smooth animations, and intuitive interactions
- **Statistics Dashboard**: View ticket counts and statistics in the banner

## 🛠️ Technology Stack

- **React.js** - UI framework
- **React-Toastify** - Toast notifications
- **HTML5** - Semantic markup
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Functionality

## 📁 Project Structure

```
customer-support-zone/
├── public/
├── src/
│   ├── components/
│   │   ├── Components.js       # All React components (Navbar, Banner, TicketCard, etc.)
│   │   └── components.css      # Component styling
│   ├── data/
│   │   └── ticketData.js       # Sample ticket data
│   ├── App.js                  # Main app component with state management
│   ├── App.css                 # App-level styling
│   ├── index.js                # React DOM render
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## 🚦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd customer-support-zone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to see the application

## 📋 How to Use

1. **View Tickets**: The left section displays all available customer tickets in a card layout
2. **Select Ticket**: Click on any ticket card to add it to your task list (right side)
3. **Task Tracking**: Manage tickets in the "Current Tasks" section on the right
4. **Mark Complete**: Click the "✓ Complete" button to resolve a ticket
5. **View Resolved**: All resolved tickets appear in the "Resolved Tickets" section
6. **Remove Task**: Click the "✕" button to remove a ticket from your task list

## 📊 Features in Detail

### Navbar
- Website logo and branding
- Navigation menu (Home, Tickets, About, Contact)
- "New Ticket" button for future ticket creation

### Banner
- Gradient background design
- Real-time statistics display
- Shows "In Progress" and "Resolved" ticket counts

### Main Section
- **Left Side**: 2-column grid layout of available tickets
- **Right Side**: Task status panel for active tickets

### Ticket Cards
- Ticket title and description
- Customer name
- Priority badge (High, Medium, Low)
- Creation date
- Hover animations

### Task Status Panel
- List of tickets currently being worked on
- Complete button to mark tickets as resolved
- Remove button to return tickets to available list
- Sticky positioning for easy access

### Resolved Tickets Section
- Shows all completed tickets
- Count of resolved tickets
- Visual distinction with green styling

### Footer
- Company information
- Quick links
- Contact details

## 🎨 Responsiveness

The application is fully responsive across all device sizes:
- **Desktop** (1024px+): Full layout with 2-column grid
- **Tablet** (768px - 1023px): Optimized layout maintaining functionality
- **Mobile** (480px - 767px): Single-column layout with stacked navigation
- **Small Phones** (< 480px): Optimized for small screens with touch-friendly buttons

## 🔔 Toast Notifications

The application uses React-Toastify for non-intrusive notifications:
- **Success**: When ticket is added/completed/removed
- **Warning**: When attempting to add duplicate ticket
- **Info**: For general information messages

## 📚 React Concepts Used

### What is JSX, and why is it used?

**JSX (JavaScript XML)** is a syntax extension for JavaScript that allows you to write HTML-like code directly in JavaScript files. It gets compiled to regular JavaScript function calls.

**Example:**
```jsx
<div className="ticket-card">
  <h3>{ticket.title}</h3>
  <p>{ticket.description}</p>
</div>
```

**Why use JSX?**
- **Readability**: Looks like HTML, making code more intuitive
- **Expressiveness**: Easier to visualize the UI structure
- **Component-Based**: Natural way to build reusable components
- **Tooling**: Better IDE support, error checking, and debugging
- **Maintainability**: Cleaner syntax compared to `React.createElement()`

### What is the difference between State and Props?

| Aspect | State | Props |
|--------|-------|-------|
| **Definition** | Data that a component manages internally | Data passed from parent to child component |
| **Mutability** | Mutable - can be changed using `setState` or hooks | Immutable - read-only from child's perspective |
| **Scope** | Local to the component | Passed down the component tree |
| **Initial Value** | Set in component constructor or `useState` | Passed by parent component |
| **Purpose** | Track component-specific data | Pass configuration/data to child components |

**Example:**
```jsx
// Parent component using State
function Parent() {
  const [count, setCount] = useState(0); // State
  
  return <Child count={count} />; // Passing state as prop
}

// Child component using Props
function Child({ count }) { // Received via Props
  return <p>Count: {count}</p>;
}
```

In the Customer Support Zone app:
- **State**: `tasksInProgress`, `resolvedTickets`, `availableTickets`
- **Props**: `ticket`, `onSelectTicket`, `inProgress`, `resolved`

### What is the useState hook, and how does it work?

**`useState`** is a React Hook that allows functional components to manage state. It was introduced in React 16.8 and revolutionized React development.

**Syntax:**
```jsx
const [stateValue, setStateValue] = useState(initialValue);
```

**Parameters:**
- `initialValue`: The initial value of the state
- Returns an array with two elements:
  - `stateValue`: The current state value
  - `setStateValue`: A function to update the state

**How it works:**
1. When `setStateValue` is called with a new value, React schedules a re-render
2. The component re-renders with the new state value
3. All child components that depend on this state are also re-rendered

**Example in Customer Support Zone:**
```jsx
const [tasksInProgress, setTasksInProgress] = useState([]); // Initially empty array

// To add a task:
const newTasks = [...tasksInProgress, ticket];
setTasksInProgress(newTasks); // Triggers re-render

// To remove a task:
const filteredTasks = tasksInProgress.filter(t => t.id !== ticketId);
setTasksInProgress(filteredTasks); // Updates state and triggers re-render
```

**Key Points:**
- Each `useState` call creates an independent state variable
- Multiple `useState` calls can be used in one component
- Order of `useState` calls must remain the same between renders
- State updates are asynchronous

### How can you share state between components in React?

There are several methods to share state between components:

#### 1. **Lifting State Up** (Most Common)
Move the shared state to the nearest common parent component.

```jsx
function Parent() {
  const [selectedTicket, setSelectedTicket] = useState(null);
  
  return (
    <div>
      <TicketList 
        onSelect={setSelectedTicket}
        selected={selectedTicket}
      />
      <TaskPanel ticket={selectedTicket} />
    </div>
  );
}
```

**Used in this app**: All ticket data is managed in `App.js` and passed down to child components.

#### 2. **Context API**
For deeply nested components or app-wide state.

```jsx
const TicketContext = React.createContext();

function Provider({ children }) {
  const [tickets, setTickets] = useState([]);
  
  return (
    <TicketContext.Provider value={{ tickets, setTickets }}>
      {children}
    </TicketContext.Provider>
  );
}

// Use in any component:
const { tickets } = useContext(TicketContext);
```

#### 3. **State Management Libraries**
- Redux
- Zustand
- Recoil
- MobX

For large applications with complex state management needs.

#### 4. **Custom Hooks**
Encapsulate and share stateful logic between components.

```jsx
function useTickets() {
  const [tickets, setTickets] = useState([]);
  // Logic here
  return { tickets, setTickets };
}
```

**In this application:** We use "Lifting State Up" where `App.js` maintains all state and passes it down to child components via props.

### How is event handling done in React?

Event handling in React follows a synthetic event system where all events are wrapped by React for cross-browser compatibility.

#### Syntax:
```jsx
<element onClick={handleClick} onChange={handleChange} />
```

#### Event Handling Methods:

**1. Arrow Function (Most Common)**
```jsx
<button onClick={() => handleClick(id)}>Click</button>
```

**2. Method Reference**
```jsx
<button onClick={this.handleClick}>Click</button>
```

**3. Bind in Constructor**
```jsx
this.handleClick = this.handleClick.bind(this);
<button onClick={this.handleClick}>Click</button>
```

#### Common Events:
- **Mouse Events**: `onClick`, `onMouseEnter`, `onMouseLeave`, `onContextMenu`
- **Form Events**: `onChange`, `onSubmit`, `onFocus`, `onBlur`
- **Keyboard Events**: `onKeyDown`, `onKeyUp`, `onKeyPress`
- **UI Events**: `onScroll`, `onResize`, `onLoad`

#### Event Object:
React passes a `SyntheticEvent` object that has all standard event properties:

```jsx
function handleClick(e) {
  e.preventDefault();  // Prevent default behavior
  e.stopPropagation(); // Stop event bubbling
  console.log(e.target.value);
}
```

**Examples from Customer Support Zone:**

```jsx
// Click event - Select ticket
<div className="ticket-card" onClick={() => onSelectTicket(ticket)}>

// Button click - Complete task
<button className="complete-btn" onClick={() => onCompleteTask(task)}>
  ✓ Complete
</button>

// Button click - New ticket
<button className="new-ticket-btn" onClick={onNewTicket}>
  + New Ticket
</button>
```

#### Key Points:
- Use camelCase for event names: `onClick`, not `onclick`
- Pass functions, not function calls: `onClick={handleClick}` not `onClick={handleClick()}`
- Access event object: `function handleClick(e) { ... }`
- React handles browser compatibility automatically

## 🎓 Learning Resources

- [React Official Documentation](https://react.dev)
- [React Hooks Documentation](https://react.dev/reference/react)
- [React-Toastify Docs](https://fkhadra.github.io/react-toastify/introduction)
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 📝 Sample Data

The application includes 12 pre-loaded tickets with various:
- Priority levels (High, Medium, Low)
- Customer names
- Descriptions
- Created dates
- Status states

All data is stored in `src/data/ticketData.js` and can be modified or connected to a backend API.

## 🔧 Customization

### Change Branding
Edit `src/components/Components.js` - Update the logo text in the Navbar component

### Modify Colors
Edit `src/components/components.css` - Update color variables and theme colors

### Add More Tickets
Edit `src/data/ticketData.js` - Add more ticket objects to the array

### Connect to API
Replace `ticketsData` in `App.js` with API fetch calls

## 🐛 Troubleshooting

**Issue**: Toast notifications not showing
- **Solution**: Ensure `ToastContainer` is rendered in App.js

**Issue**: Styling not applying
- **Solution**: Check that CSS files are imported correctly

**Issue**: State not updating
- **Solution**: Always create new state objects, don't mutate directly

## 📄 License

This project is open source and available for personal and educational use.

## 👨‍💻 Development

To contribute or modify:

1. Fork or clone the repository
2. Create a new branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Created with ❤️ using React.js**

Version 1.0.0 - Built on React 18.2.0
