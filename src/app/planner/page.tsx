"use client";

import { useTaskStore } from "@/stores/task-store";
import { TaskList } from "@/components/tasks/task-list";
import { isDueToday, isColdTask } from "@/lib/utils";
import { CalendarDays, Zap, ListTodo, Heart } from "lucide-react";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

export default function PlannerPage() {
  const tasks = useTaskStore((s) => s.tasks);

  const todayTasks = tasks.filter(
    (t) => t.status !== "done" && isDueToday(t) && !isColdTask(t)
  );
  const doNextTasks = tasks.filter(
    (t) => t.status === "do_next" && !isColdTask(t)
  );
  const routineTasks = tasks.filter(
    (t) => t.is_routine && t.status !== "done"
  );

  const today = format(new Date(), "yyyy年M月d日(EEEE)", { locale: ja });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <CalendarDays className="w-6 h-6 text-indigo-500" />
          My Day
        </h1>
        <p className="text-sm text-gray-500 mt-1">{today}</p>
      </div>

      <div className="grid gap-4">
        <section className="card p-4">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-amber-500" />
            今日期限のタスク
          </h2>
          <TaskList
            tasks={todayTasks}
            emptyMessage="今日期限のタスクはありません"
          />
        </section>

        <section className="card p-4">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <ListTodo className="w-5 h-5 text-blue-500" />
            Do Next
          </h2>
          <TaskList
            tasks={doNextTasks}
            emptyMessage="Do Nextタスクはありません"
          />
        </section>

        <section className="card p-4">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-rose-500" />
            セルフケア / ルーティン
          </h2>
          <TaskList
            tasks={routineTasks}
            emptyMessage="ルーティンは設定されていません"
          />
        </section>
      </div>
    </div>
  );
}
