export const UserRolesEnum = {
  ADMIN: 'admin',
  PROJECT_ADMIN: 'project_admin',
  MEMBER: 'member',
}

export const AvailableUserRole = Object.values(UserRolesEnum);

export const TaskListEnum = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done',
}

export const AvailableTaskList = Object.values(TaskListEnum);