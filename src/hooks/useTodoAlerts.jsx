import { useEffect } from "react";

 const useTodoAlerts = (todos, setTodos, userEmail, setToast) => {
  useEffect(() => {
    // Run check every 30 seconds
    const interval = setInterval(() => {
      if (!userEmail) return; // Don't check if no email registered

      const now = new Date();
      const oneHour = 60 * 60 * 1000;

      let needsUpdate = false;

      // Check all active tasks
      const updatedTodos = todos.map((todo) => {
        if (todo.status !== "active" || !todo.dueDate || todo.emailAlertSent)
          return todo;

        const due = new Date(todo.dueDate);
        const diff = due - now;

        // If due in less than 1 hour (and positive)
        if (diff > 0 && diff <= oneHour) {
          needsUpdate = true;
          // Trigger Toast
          setToast({
            visible: true,
            message: `Warning sent to ${userEmail} for "${todo.text}"`,
          });
          // Auto hide toast after 5s
          setTimeout(() => setToast({ visible: false, message: "" }), 5000);

          return { ...todo, emailAlertSent: true };
        }
        return todo;
      });

      if (needsUpdate) {
        setTodos(updatedTodos);
      }
    }, 30000); // Check every 30s

    return () => clearInterval(interval);
  }, [todos, userEmail, setTodos, setToast]);
};

export default useTodoAlerts;


