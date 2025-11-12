export const AUTH_ENDPOINTS = {
  LOGIN: '/login',
};

export const USER_ENDPOINTS = {
  GET_ALL_USERS: '/users',
  GET_DEFAULT_PROJECT: (userId) => `/users/${userId}/default-project`,
};

export const REGISTER_ENDPOINTS = {
  REGISTER_USER: '/register',
};

export const PROJECT_ENDPOINTS = {
  CREATE_PROJECT: '/project',
  GET_PROJECTS_BY_USER: (userId) => `/project/user/${userId}`,
  GET_PROJECT_BY_ID: (projectId) => `/project/${projectId}`,
  UPDATE_PROJECT: (projectId) => `/project/${projectId}`,
};

export const TASK_ENDPOINTS = {
  CREATE_TASK: '/task',
  GET_TASKS_BY_PROJECT: (projectId) => `/task/project/${projectId}`,
  GET_TASKS_BY_USER: (userId) => `/task/user/${userId}`,
  UPDATE_TASK: (taskId) => `/task/${taskId}`,
  UPDATE_TASK_STATUS: (taskId) => `/task/${taskId}/status`,
};
