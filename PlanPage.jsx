
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function PlanPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get data from previous page or use defaults
  const state = location.state || {
    skills: "React, Python",
    targetRole: "SDE",
    hoursPerWeek: 10,
    totalDays: 14
  };

  // Generate initial tasks based on total days
  const generateTasks = (days, role) => {
    const sdeTasks = [
      "Data Structures Basics",
      "Arrays & Strings",
      "Linked Lists",
      "Stacks & Queues",
      "Trees & BST",
      "Graphs Basics",
      "Dynamic Programming I",
      "Dynamic Programming II",
      "System Design Intro",
      "Database Concepts",
      "OS Fundamentals",
      "Networking Basics",
      "Behavioral Questions",
      "Mock Problems",
      "Company Research",
      "Resume Review"
    ];

    // Create array of day tasks with topics cycling through available tasks
    return Array.from({ length: days }, (_, i) => ({
      id: i + 1,
      title: `Day ${i + 1}`,
      topics: [sdeTasks[i % sdeTasks.length], `Practice ${role} Questions`],
      completed: false
    }));
  };

  // Initialize state from localStorage or generate new tasks
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("placementPlanTasks");
    if (saved) {
      return JSON.parse(saved);
    }
    return generateTasks(state.totalDays, state.targetRole);
  });

  const [mockInterviewEnabled, setMockInterviewEnabled] = useState(false);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("placementPlanTasks", JSON.stringify(tasks));
    
    // Check if all tasks are completed to enable mock interview
    const allCompleted = tasks.every(task => task.completed);
    setMockInterviewEnabled(allCompleted);
  }, [tasks]);

  // Toggle task completion status
  const toggleTaskCompletion = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Calculate progress percentage
  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercentage = Math.round((completedCount / tasks.length) * 100);

  // Handle mock interview start
  const handleMockInterview = () => {
    if (mockInterviewEnabled) {
      alert("🎉 Congratulations! Starting your Mock Interview...");
      // Navigate to mock interview page or trigger interview
    }
  };

  // Reset all progress with confirmation
  const handleReset = () => {
    const confirmed = window.confirm("Are you sure you want to reset all progress?");
    if (confirmed) {
      const resetTasks = tasks.map(task => ({ ...task, completed: false }));
      setTasks(resetTasks);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header Section */}
      <header className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.highlight}>Your</span> Placement Plan
        </h1>
        <p className={styles.subtitle}>
          Target: {state.targetRole} | {state.hoursPerWeek} hrs/week | {state.totalDays} Days
        </p>
      </header>

      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        <div className={styles.progressInfo}>
          <span>Progress</span>
          <span>{completedCount}/{tasks.length} Days Completed</span>
        </div>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <span className={styles.progressPercent}>{progressPercentage}%</span>
      </div>

      {/* Day Cards Grid */}
      <div className={styles.grid}>
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`${styles.dayCard} ${task.completed ? styles.completed : ""}`}
            onClick={() => toggleTaskCompletion(task.id)}
          >
            {/* Checkbox */}
            <div className={styles.checkbox}>
              {task.completed && (
                <svg viewBox="0 0 24 24" className={styles.checkIcon}>
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              )}
            </div>

            {/* Day Info */}
            <div className={styles.dayInfo}>
              <h3 className={styles.dayTitle}>{task.title}</h3>
              <ul className={styles.topicList}>
                {task.topics.map((topic, idx) => (
                  <li key={idx} className={styles.topic}>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            {/* Status Badge */}
            <span className={styles.statusBadge}>
              {task.completed ? "✓ Done" : "Pending"}
            </span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button 
          className={styles.resetButton}
          onClick={handleReset}
        >
          Reset Progress
        </button>

        <button
          className={`${styles.mockButton} ${mockInterviewEnabled ? styles.enabled : styles.disabled}`}
          onClick={handleMockInterview}
          disabled={!mockInterviewEnabled}
        >
          {mockInterviewEnabled 
            ? "🎯 Start Mock Interview" 
            : `🔒 Complete All Days to Unlock (${tasks.length - completedCount} remaining)`
          }
        </button>
      </div>

      {/* Back Button */}
      <button 
        className={styles.backButton}
        onClick={() => navigate("/details")}
      >
        ← Back to Details
      </button>
    </div>
  );
}