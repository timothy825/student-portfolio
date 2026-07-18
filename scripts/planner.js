document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskQueueTarget = document.getElementById('task-queue-target');
    const scratchArea = document.getElementById('scratch-area');
    const streakDisp = document.getElementById('streak-disp');
    const btnStreakBoost = document.getElementById('btn-streak-boost');

    const statTotal = document.getElementById('stat-total');
    const statCompleted = document.getElementById('stat-completed');
    const statPending = document.getElementById('stat-pending');
    const statProgress = document.getElementById('stat-progress');

    let tasks = JSON.parse(localStorage.getItem('ikb_portfolio_tasks')) || [];
    let streakCount = parseInt(localStorage.getItem('ikb_portfolio_streak')) || 0;

    if (scratchArea) {
        scratchArea.value = localStorage.getItem('ikb_portfolio_notes') || '';
        scratchArea.addEventListener('input', () => {
            localStorage.setItem('ikb_portfolio_notes', scratchArea.value);
        });
    }

    if (streakDisp) {
        streakDisp.textContent = streakCount;
        btnStreakBoost.addEventListener('click', () => {
            streakCount++;
            streakDisp.textContent = streakCount;
            localStorage.setItem('ikb_portfolio_streak', streakCount);
        });
    }

    function updateMetrics() {
        if (!statTotal) return;
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const progressPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        statTotal.textContent = total;
        statCompleted.textContent = completed;
        statPending.textContent = pending;
        statProgress.textContent = progressPercentage + '%';
    }

    function saveTasksToStorage() {
        localStorage.setItem('ikb_portfolio_tasks', JSON.stringify(tasks));
        updateMetrics();
    }

    function renderTasks() {
        if (!taskQueueTarget) return;
        taskQueueTarget.innerHTML = '';

        if (tasks.length === 0) {
            taskQueueTarget.innerHTML = `<div class="empty-state">Scheduler queue empty. Input new tasks to populate data.</div>`;
            updateMetrics();
            return;
        }

        tasks.forEach(t => {
            const taskRow = document.createElement('div');
            taskRow.className = `task-item priority-${t.priority} ${t.completed ? 'completed' : ''}`;
            taskRow.setAttribute('data-id', t.id);

            taskRow.innerHTML = `
                <div class="task-left">
                    <input type="checkbox" ${t.completed ? 'checked' : ''} class="task-toggle-chk">
                    <div class="task-info-text">
                        <span class="task-title">${t.name}</span>
                        <div class="task-meta">
                            <span>Target: ${t.date}</span>
                            <span class="badge badge-progress" style="font-size:0.65rem; padding:0.1rem 0.4rem;">${t.category}</span>
                        </div>
                    </div>
                </div>
                <button class="task-btn-delete" aria-label="Drop Node"><i class="fas fa-trash-alt"></i></button>
            `;

            taskRow.querySelector('.task-toggle-chk').addEventListener('change', (e) => {
                t.completed = e.target.checked;
                taskRow.classList.toggle('completed', t.completed);
                saveTasksToStorage();
            });

            taskRow.querySelector('.task-btn-delete').addEventListener('click', () => {
                tasks = tasks.filter(item => item.id !== t.id);
                saveTasksToStorage();
                renderTasks();
            });

            taskQueueTarget.appendChild(taskRow);
        });

        updateMetrics();
    }

    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('task-name');
            const priorityInput = document.getElementById('task-priority');
            const dateInput = document.getElementById('task-date');
            const catInput = document.getElementById('task-category');

            const newTask = {
                id: Date.now().toString(),
                name: nameInput.value.trim(),
                priority: priorityInput.value,
                date: dateInput.value,
                category: catInput.value,
                completed: false
            };

            tasks.push(newTask);
            saveTasksToStorage();
            renderTasks();

            nameInput.value = '';
            dateInput.value = '';
        });
    }

    renderTasks();
});