// ===== Core Entity Types =====

export type TaskStatus = "inbox" | "do_next" | "delegated" | "someday" | "snoozed" | "done";
export type Priority = "none" | "low" | "medium" | "high";
export type NoteStatus = "inbox" | "active" | "archived";
export type ProjectStatus = "active" | "completed" | "on_hold" | "cancelled";
export type GoalStatus = "active" | "achieved" | "abandoned";

export interface Task {
  id: string;
  user_id: string;
  title: string;
  body: string | null;
  status: TaskStatus;
  priority: Priority;
  context: string | null;
  delegated_to: string | null;
  snooze_until: string | null;
  due_date: string | null;
  project_id: string | null;
  area_id: string | null;
  is_routine: boolean;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string | null;
  status: NoteStatus;
  is_fleeting: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  priority: Priority;
  area_id: string | null;
  due_date: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  area_id: string | null;
  target_date: string | null;
  status: GoalStatus;
  created_at: string;
  updated_at: string;
  milestones?: GoalMilestone[];
}

export interface GoalMilestone {
  id: string;
  goal_id: string;
  title: string;
  is_complete: boolean;
  sort_order: number;
  completed_at: string | null;
}

export interface Area {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Resource {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  icon: string | null;
  area_id: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: string;
  user_id: string;
  name: string;
  color: string | null;
}
