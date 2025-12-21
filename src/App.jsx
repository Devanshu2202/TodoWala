import React, { useState } from "react";
import { useStickyState, useDebounce, useTodoAlerts } from "./hooks";
import "./App.css"; /* c:\Users\devmi\Desktop\TodoWala\src\components\Background.jsx */
import {
  Background,
  ConfettiCanvas,
  ModernDatePicker,
  Toast,
  SettingsModal,
  DuplicateModal,
  TodoItem,
  FilterBar,
  EmptyState /* c:\Users\devmi\Desktop\TodoWala\src\components\FilterBar.jsx */,
  Footer,
  Header,
  TodoInput,
} from "./components/ui";

export default function App() {
  const [todos, setTodos] = useStickyState([], "todowala-data");
  const [userEmail, setUserEmail] = useStickyState("", "todowala-email");

  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("active");
  const [dragItemIndex, setDragItemIndex] = useState(null);
  const [dragOverItemIndex, setDragOverItemIndex] = useState(null);
  const [isDarkMode, setIsDarkMode] = useStickyState(false, "todowala-theme");
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Modals & Notifications
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [duplicateModal, setDuplicateModal] = useState({
    isOpen: false,
    existingId: null,
    newText: "",
    newPriority: "medium",
    newDueDate: "",
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // --- Background Check for 1 Hour Warning ---
  useTodoAlerts(todos, setTodos, userEmail, setToast);

  const activeCount = todos.filter((t) => t.status === "active").length;
  const completedCount = todos.filter((t) => t.status === "completed").length;
  const totalActionable = activeCount + completedCount;

  const overdueCount = todos.filter((t) => {
    if (t.status !== "active") return false;
    if (!t.dueDate) return false;
    const due = new Date(t.dueDate);
    return due < new Date();
  }).length;

  const createTodo = (text, priority, date) => ({
    id: Date.now(),
    text: text,
    status: "active",
    priority: priority,
    dueDate: date,
    emailAlertSent: false, // New flag for tracking emails
    createdAt: new Date().toISOString(),
  });

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const trimmedInput = inputValue.trim();
    const existingTodo = todos.find(
      (t) => t.text.toLowerCase() === trimmedInput.toLowerCase()
    );

    if (existingTodo) {
      setDuplicateModal({
        isOpen: true,
        existingId: existingTodo.id,
        newText: trimmedInput,
        newPriority: priority,
        newDueDate: dueDate,
      });
      return;
    }

    const newTodo = createTodo(trimmedInput, priority, dueDate);
    setTodos([newTodo, ...todos]);
    setInputValue("");
    setDueDate("");
  };

  const handleOverwrite = () => {
    setTodos(
      todos.map((t) =>
        t.id === duplicateModal.existingId
          ? {
              ...t,
              priority: duplicateModal.newPriority,
              dueDate: duplicateModal.newDueDate,
              status: "active",
              emailAlertSent: false, // Reset alert if rewritten
              createdAt: new Date().toISOString(),
            }
          : t
      )
    );
    setDuplicateModal({
      isOpen: false,
      existingId: null,
      newText: "",
      newPriority: "medium",
      newDueDate: "",
    });
    setInputValue("");
    setDueDate("");
  };

  const handleCopy = () => {
    const newTodo = createTodo(
      duplicateModal.newText,
      duplicateModal.newPriority,
      duplicateModal.newDueDate
    );
    setTodos([newTodo, ...todos]);
    setDuplicateModal({
      isOpen: false,
      existingId: null,
      newText: "",
      newPriority: "medium",
      newDueDate: "",
    });
    setInputValue("");
    setDueDate("");
  };

  const toggleComplete = (id) => {
    const todo = todos.find((t) => t.id === id);
    const isNowComplete = todo.status !== "completed";

    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, status: isNowComplete ? "completed" : "active" }
          : t
      )
    );

    if (isNowComplete) {
      setConfettiTrigger((prev) => prev + 1);
    }
  };

  const updateTodoText = (id, newText) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  const archiveTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id !== id) return todo;
        return {
          ...todo,
          status: todo.status === "archived" ? "active" : "archived",
        };
      })
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    if (
      window.confirm("Are you sure you want to delete all completed tasks?")
    ) {
      setTodos(todos.filter((t) => t.status !== "completed"));
    }
  };

  const handleDragStart = (e, index) => setDragItemIndex(index);
  const handleDragEnter = (e, index) => setDragOverItemIndex(index);
  const handleDragEnd = () => {
    const _todos = [...todos];
    if (
      dragItemIndex !== null &&
      dragOverItemIndex !== null &&
      filter === "active" &&
      !debouncedSearchTerm
    ) {
      const filteredList = _todos.filter((t) => t.status === filter);
      const itemToMove = filteredList[dragItemIndex];

      const realFromIndex = _todos.indexOf(itemToMove);
      const realToIndex = _todos.indexOf(filteredList[dragOverItemIndex]);

      if (realFromIndex !== -1 && realToIndex !== -1) {
        const updatedTodos = [..._todos];
        updatedTodos.splice(realFromIndex, 1);
        updatedTodos.splice(realToIndex, 0, itemToMove);
        setTodos(updatedTodos);
      }
    }
    setDragItemIndex(null);
    setDragOverItemIndex(null);
  };

  const filteredTodos = todos
    .filter((todo) => todo.status === filter)
    .filter((todo) =>
      todo.text.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );

  const searchSuggestions =
    searchTerm.length > 0
      ? todos
          .filter((t) =>
            t.text.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .slice(0, 5)
      : [];

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-500 ease-in-out selection:bg-indigo-500 selection:text-white ${
        isDarkMode
          ? "bg-slate-900 text-slate-100"
          : "bg-[#F3F4F6] text-slate-800"
      }`}
    >
      {/* Modals & Overlays */}
      <ConfettiCanvas trigger={confettiTrigger} />
      <Toast
        visible={toast.visible}
        message={toast.message}
        onClose={() => setToast({ ...toast, visible: false })}
      />
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        email={userEmail}
        setEmail={setUserEmail}
        isDarkMode={isDarkMode}
      />
      <DuplicateModal
        isOpen={duplicateModal.isOpen}
        onClose={() => setDuplicateModal({ ...duplicateModal, isOpen: false })}
        onOverwrite={handleOverwrite}
        onCopy={handleCopy}
        existingTodo={todos.find((t) => t.id === duplicateModal.existingId)}
        newTodo={{ text: duplicateModal.newText }}
      />

      {/* Background decoration */}
      <Background isDarkMode={isDarkMode} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8 md:py-16">
        <Header
          activeCount={activeCount}
          completedCount={completedCount}
          totalCount={totalActionable}
          overdueCount={overdueCount}
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        {/* Spotlight Input Area */}
        <TodoInput
          inputValue={inputValue}
          setInputValue={setInputValue}
          handleAddTodo={handleAddTodo}
          priority={priority}
          setPriority={setPriority}
          isDarkMode={isDarkMode}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          showSuggestions={showSuggestions}
          setShowSuggestions={setShowSuggestions}
          searchSuggestions={searchSuggestions}
          todosCount={todos.length}
        >
          <ModernDatePicker
            value={dueDate}
            onChange={setDueDate}
            isDarkMode={isDarkMode}
          />
        </TodoInput>

        {/* Filters & Actions */}
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          isDarkMode={isDarkMode}
          filteredCount={filteredTodos.length}
          clearCompleted={clearCompleted}
        />

        {/* Todo List */}
        <div className="space-y-1 min-h-[300px]">
          {filteredTodos.length === 0 ? (
            <EmptyState
              type={filter}
              isDarkMode={isDarkMode}
              isSearchActive={!!debouncedSearchTerm}
            />
          ) : (
            filteredTodos.map((todo, index) => (
              <TodoItem
                key={todo.id}
                index={index}
                todo={todo}
                toggleComplete={toggleComplete}
                deleteTodo={deleteTodo}
                archiveTodo={archiveTodo}
                updateTodoText={updateTodoText}
                onDragStart={handleDragStart}
                onDragEnter={handleDragEnter}
                onDragEnd={handleDragEnd}
                isDragging={index === dragItemIndex}
                isDarkMode={isDarkMode}
              />
            ))
          )}
        </div>

        {/* Footer info */}
        <Footer isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}
