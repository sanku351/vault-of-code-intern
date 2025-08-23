// Smart Habit Tracker - Advanced JavaScript Functionality
class SmartHabitTracker {
  constructor() {
    this.habits = JSON.parse(localStorage.getItem("habits")) || []
    this.moodData = JSON.parse(localStorage.getItem("moodData")) || []
    this.currentMood = null
    this.charts = {}

    this.init()
  }

  init() {
    this.setupEventListeners()
    this.loadTheme()
    this.updateDashboard()
    this.renderHabits()
    this.initializeCharts()
    this.showMoodModal()
    this.generateAIInsights()
  }

  setupEventListeners() {
    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      this.toggleTheme()
    })

    // Add habit button
    document.getElementById("addHabitBtn").addEventListener("click", () => {
      this.showAddHabitModal()
    })

    // Modal close buttons
    document.getElementById("closeMoodModal").addEventListener("click", () => {
      this.hideMoodModal()
    })

    document.getElementById("closeHabitModal").addEventListener("click", () => {
      this.hideAddHabitModal()
    })

    // Mood selection
    document.querySelectorAll(".mood-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.selectMood(e.target)
      })
    })

    // Save mood
    document.getElementById("saveMoodBtn").addEventListener("click", () => {
      this.saveMood()
    })

    // Habit form submission
    document.getElementById("habitForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.addHabit()
    })

    // Close modals on outside click
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.remove("active")
        }
      })
    })
  }

  // Theme Management
  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme")
    const newTheme = currentTheme === "dark" ? "light" : "dark"

    document.documentElement.setAttribute("data-theme", newTheme)
    localStorage.setItem("theme", newTheme)

    const icon = document.querySelector("#themeToggle i")
    icon.className = newTheme === "dark" ? "fas fa-sun" : "fas fa-moon"

    // Update charts with new theme
    setTimeout(() => this.updateChartsTheme(), 100)
  }

  loadTheme() {
    const savedTheme = localStorage.getItem("theme") || "light"
    document.documentElement.setAttribute("data-theme", savedTheme)

    const icon = document.querySelector("#themeToggle i")
    icon.className = savedTheme === "dark" ? "fas fa-sun" : "fas fa-moon"
  }

  // Mood Management
  showMoodModal() {
    const today = new Date().toDateString()
    const todayMood = this.moodData.find((m) => m.date === today)

    if (!todayMood) {
      document.getElementById("moodModal").classList.add("active")
    } else {
      this.currentMood = todayMood.mood
      document.getElementById("currentMood").textContent = todayMood.emoji
    }
  }

  hideMoodModal() {
    document.getElementById("moodModal").classList.remove("active")
  }

  selectMood(button) {
    document.querySelectorAll(".mood-btn").forEach((btn) => {
      btn.classList.remove("selected")
    })
    button.classList.add("selected")
    this.currentMood = {
      value: Number.parseInt(button.dataset.value),
      emoji: button.dataset.mood,
    }
  }

  saveMood() {
    if (!this.currentMood) return

    const today = new Date().toDateString()
    const existingMoodIndex = this.moodData.findIndex((m) => m.date === today)

    const moodEntry = {
      date: today,
      mood: this.currentMood.value,
      emoji: this.currentMood.emoji,
      timestamp: new Date().toISOString(),
    }

    if (existingMoodIndex >= 0) {
      this.moodData[existingMoodIndex] = moodEntry
    } else {
      this.moodData.push(moodEntry)
    }

    localStorage.setItem("moodData", JSON.stringify(this.moodData))
    document.getElementById("currentMood").textContent = this.currentMood.emoji

    this.hideMoodModal()
    this.updateMoodChart()
    this.generateAIInsights()
  }

  // Habit Management
  showAddHabitModal() {
    document.getElementById("addHabitModal").classList.add("active")
  }

  hideAddHabitModal() {
    document.getElementById("addHabitModal").classList.remove("active")
    document.getElementById("habitForm").reset()
  }

  addHabit() {
    const name = document.getElementById("habitName").value
    const category = document.getElementById("habitCategory").value
    const frequency = document.getElementById("habitFrequency").value

    const habit = {
      id: Date.now(),
      name,
      category,
      frequency,
      createdAt: new Date().toISOString(),
      completions: [],
      streak: 0,
    }

    this.habits.push(habit)
    localStorage.setItem("habits", JSON.stringify(this.habits))

    this.hideAddHabitModal()
    this.renderHabits()
    this.updateDashboard()
    this.updateCharts()
    this.generateAIInsights()
  }

  completeHabit(habitId) {
    const habit = this.habits.find((h) => h.id === habitId)
    if (!habit) return

    const today = new Date().toDateString()
    const alreadyCompleted = habit.completions.some((c) => c.date === today)

    if (alreadyCompleted) {
      // Remove completion
      habit.completions = habit.completions.filter((c) => c.date !== today)
    } else {
      // Add completion
      habit.completions.push({
        date: today,
        timestamp: new Date().toISOString(),
      })
    }

    // Update streak
    habit.streak = this.calculateStreak(habit)

    localStorage.setItem("habits", JSON.stringify(this.habits))
    this.renderHabits()
    this.updateDashboard()
    this.updateCharts()
    this.generateAIInsights()
  }

  calculateStreak(habit) {
    if (habit.completions.length === 0) return 0

    const sortedCompletions = habit.completions.map((c) => new Date(c.date)).sort((a, b) => b - a)

    let streak = 0
    const currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)

    for (const completion of sortedCompletions) {
      completion.setHours(0, 0, 0, 0)

      if (completion.getTime() === currentDate.getTime()) {
        streak++
        currentDate.setDate(currentDate.getDate() - 1)
      } else if (completion.getTime() === currentDate.getTime() + 86400000) {
        // Yesterday
        streak++
        currentDate.setDate(currentDate.getDate() - 1)
      } else {
        break
      }
    }

    return streak
  }

  renderHabits() {
    const container = document.getElementById("habitsContainer")
    const today = new Date().toDateString()

    if (this.habits.length === 0) {
      container.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 2rem; color: var(--text-secondary);">
                    <i class="fas fa-plus-circle" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>No habits yet. Click "Add Habit" to get started!</p>
                </div>
            `
      return
    }

    container.innerHTML = this.habits
      .map((habit) => {
        const isCompleted = habit.completions.some((c) => c.date === today)
        const completionRate = this.getHabitCompletionRate(habit)

        return `
                <div class="habit-item">
                    <div class="habit-info">
                        <div class="habit-icon">
                            <i class="fas ${this.getCategoryIcon(habit.category)}"></i>
                        </div>
                        <div class="habit-details">
                            <h4>${habit.name}</h4>
                            <p>${habit.category} • ${habit.frequency} • ${habit.streak} day streak</p>
                        </div>
                    </div>
                    <div class="habit-actions">
                        <div class="habit-progress">
                            <span>${Math.round(completionRate)}%</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${completionRate}%"></div>
                            </div>
                        </div>
                        <button class="complete-btn ${isCompleted ? "completed" : ""}" 
                                onclick="habitTracker.completeHabit(${habit.id})">
                            <i class="fas ${isCompleted ? "fa-check" : "fa-plus"}"></i>
                        </button>
                    </div>
                </div>
            `
      })
      .join("")
  }

  getCategoryIcon(category) {
    const icons = {
      health: "fa-heart",
      productivity: "fa-rocket",
      learning: "fa-book",
      social: "fa-users",
      creative: "fa-palette",
    }
    return icons[category] || "fa-star"
  }

  getHabitCompletionRate(habit) {
    const daysActive = Math.max(1, Math.ceil((new Date() - new Date(habit.createdAt)) / (1000 * 60 * 60 * 24)))
    return Math.min(100, (habit.completions.length / daysActive) * 100)
  }

  // Dashboard Updates
  updateDashboard() {
    const today = new Date().toDateString()
    const todayCompletions = this.habits.filter((h) => h.completions.some((c) => c.date === today)).length

    const totalCompletions = this.habits.reduce((sum, h) => sum + h.completions.length, 0)
    const totalPossible =
      this.habits.length *
      Math.max(
        1,
        Math.ceil(
          (new Date() - new Date(Math.min(...this.habits.map((h) => new Date(h.createdAt))))) / (1000 * 60 * 60 * 24),
        ),
      )
    const completionRate = totalPossible > 0 ? Math.round((totalCompletions / totalPossible) * 100) : 0

    const maxStreak = Math.max(0, ...this.habits.map((h) => h.streak))

    document.getElementById("totalHabits").textContent = this.habits.length
    document.getElementById("completionRate").textContent = `${completionRate}%`
    document.getElementById("todayCompleted").textContent = `${todayCompletions}/${this.habits.length}`
    document.getElementById("currentStreak").textContent = maxStreak
  }

  // Charts
  initializeCharts() {
    this.initWeeklyChart()
    this.initHabitChart()
    this.initMoodChart()
  }

  initWeeklyChart() {
    const ctx = document.getElementById("weeklyChart").getContext("2d")
    const weekData = this.getWeeklyData()

    this.charts.weekly = new Chart(ctx, {
      type: "line",
      data: {
        labels: weekData.labels,
        datasets: [
          {
            label: "Habits Completed",
            data: weekData.data,
            borderColor: "#6366f1",
            backgroundColor: "rgba(99, 102, 241, 0.1)",
            borderWidth: 3,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(148, 163, 184, 0.1)",
            },
          },
          x: {
            grid: {
              color: "rgba(148, 163, 184, 0.1)",
            },
          },
        },
      },
    })
  }

  initHabitChart() {
    const ctx = document.getElementById("habitChart").getContext("2d")
    const categoryData = this.getCategoryData()

    this.charts.habit = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: categoryData.labels,
        datasets: [
          {
            data: categoryData.data,
            backgroundColor: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      },
    })
  }

  initMoodChart() {
    const ctx = document.getElementById("moodChart").getContext("2d")
    const moodChartData = this.getMoodChartData()

    this.charts.mood = new Chart(ctx, {
      type: "bar",
      data: {
        labels: moodChartData.labels,
        datasets: [
          {
            label: "Mood Score",
            data: moodChartData.data,
            backgroundColor: "rgba(16, 185, 129, 0.8)",
            borderColor: "#10b981",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 5,
            grid: {
              color: "rgba(148, 163, 184, 0.1)",
            },
          },
          x: {
            grid: {
              color: "rgba(148, 163, 184, 0.1)",
            },
          },
        },
      },
    })
  }

  getWeeklyData() {
    const labels = []
    const data = []

    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateString = date.toDateString()

      labels.push(date.toLocaleDateString("en-US", { weekday: "short" }))

      const completions = this.habits.filter((habit) => habit.completions.some((c) => c.date === dateString)).length

      data.push(completions)
    }

    return { labels, data }
  }

  getCategoryData() {
    const categories = {}
    this.habits.forEach((habit) => {
      categories[habit.category] = (categories[habit.category] || 0) + 1
    })

    return {
      labels: Object.keys(categories),
      data: Object.values(categories),
    }
  }

  getMoodChartData() {
    const last7Days = []
    const moodScores = []

    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateString = date.toDateString()

      last7Days.push(date.toLocaleDateString("en-US", { weekday: "short" }))

      const moodEntry = this.moodData.find((m) => m.date === dateString)
      moodScores.push(moodEntry ? moodEntry.mood : 0)
    }

    return {
      labels: last7Days,
      data: moodScores,
    }
  }

  updateCharts() {
    if (this.charts.weekly) {
      const weekData = this.getWeeklyData()
      this.charts.weekly.data.labels = weekData.labels
      this.charts.weekly.data.datasets[0].data = weekData.data
      this.charts.weekly.update()
    }

    if (this.charts.habit) {
      const categoryData = this.getCategoryData()
      this.charts.habit.data.labels = categoryData.labels
      this.charts.habit.data.datasets[0].data = categoryData.data
      this.charts.habit.update()
    }
  }

  updateMoodChart() {
    if (this.charts.mood) {
      const moodChartData = this.getMoodChartData()
      this.charts.mood.data.labels = moodChartData.labels
      this.charts.mood.data.datasets[0].data = moodChartData.data
      this.charts.mood.update()
    }
  }

  updateChartsTheme() {
    Object.values(this.charts).forEach((chart) => {
      if (chart) {
        chart.update()
      }
    })
  }

  // AI Insights
  async generateAIInsights() {
    const summary = {
      habits: this.habits,
      moodData: this.moodData,
    }

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=YOUR_GEMINI_API_KEY",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `You are an AI habit coach. Analyze my habit and mood data: ${JSON.stringify(summary)}. 
                         Give me 3 short personalized insights with motivation.`,
                  },
                ],
              },
            ],
          }),
        },
      )

      const data = await response.json()
      console.log("Gemini Response:", data)

      // Extract AI text
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No insights generated."

      // Show AI insights in the UI
      document.getElementById("insightsContent").innerHTML = `
        <div class="insight-item">
          <i class="fas fa-robot"></i>
          <p>${aiText.replace(/\n/g, "<br>")}</p>
        </div>
      `
    } catch (err) {
      console.error("Gemini AI Insights error:", err)

      // Fallback to static insights if Gemini fails
      this.generateStaticInsights()
    }
  }

  // Fallback method for static insights when AI fails
  generateStaticInsights() {
    const insights = []

    // Completion rate insight
    const totalCompletions = this.habits.reduce((sum, h) => sum + h.completions.length, 0)
    const avgCompletionRate = this.habits.length > 0 ? totalCompletions / this.habits.length : 0

    if (avgCompletionRate > 5) {
      insights.push({
        icon: "fa-trophy",
        text: "Excellent consistency! You're building strong habits. Keep up the momentum!",
      })
    } else if (avgCompletionRate > 2) {
      insights.push({
        icon: "fa-chart-line",
        text: "Good progress! Try setting reminders to boost your completion rate.",
      })
    } else if (this.habits.length > 0) {
      insights.push({
        icon: "fa-lightbulb",
        text: "Start small! Focus on 1-2 habits and build consistency before adding more.",
      })
    }

    // Mood correlation
    if (this.moodData.length > 3) {
      const avgMood = this.moodData.reduce((sum, m) => sum + m.mood, 0) / this.moodData.length
      const recentMood = this.moodData.slice(-3).reduce((sum, m) => sum + m.mood, 0) / 3

      if (recentMood > avgMood) {
        insights.push({
          icon: "fa-smile",
          text: "Your mood has been improving! Your habits might be contributing to this positive trend.",
        })
      }
    }

    // Best day insight
    const dayCompletions = {}
    this.habits.forEach((habit) => {
      habit.completions.forEach((completion) => {
        const day = new Date(completion.date).toLocaleDateString("en-US", { weekday: "long" })
        dayCompletions[day] = (dayCompletions[day] || 0) + 1
      })
    })

    const bestDay = Object.keys(dayCompletions).reduce(
      (a, b) => (dayCompletions[a] > dayCompletions[b] ? a : b),
      "Monday",
    )

    if (Object.keys(dayCompletions).length > 0) {
      insights.push({
        icon: "fa-calendar-star",
        text: `${bestDay}s are your most productive days. Consider scheduling important habits then.`,
      })
    }

    // Category insight
    const categories = {}
    this.habits.forEach((habit) => {
      categories[habit.category] = (categories[habit.category] || 0) + 1
    })

    const topCategory = Object.keys(categories).reduce((a, b) => (categories[a] > categories[b] ? a : b), "health")

    if (Object.keys(categories).length > 1) {
      insights.push({
        icon: "fa-balance-scale",
        text: `You're focusing heavily on ${topCategory} habits. Consider balancing with other areas.`,
      })
    }

    this.renderInsights(insights)
  }

  renderInsights(insights) {
    const container = document.getElementById("insightsContent")

    if (insights.length === 0) {
      container.innerHTML = `
                <div class="insight-item">
                    <i class="fas fa-robot"></i>
                    <p>Start tracking habits to get personalized AI insights!</p>
                </div>
            `
      return
    }

    container.innerHTML = insights
      .map(
        (insight) => `
            <div class="insight-item">
                <i class="fas ${insight.icon}"></i>
                <p>${insight.text}</p>
            </div>
        `,
      )
      .join("")
  }
}

// Initialize the app
const habitTracker = new SmartHabitTracker()

// Service Worker for offline functionality (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration)
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError)
      })
  })
}
