const regexRules = {
  user: {
    username: /^[a-zA-Z ]{2,50}$/,
    email: /^\S+@\S+\.\S+$/,
    password: /^.{6,}$/,
  },
  login: {
    email: /^\S+@\S+\.\S+$/,
    password: /^.{6,}$/,
    deviceName: /^[a-zA-Z0-9 _-]{2,100}$/,
    deviceType: /^[a-zA-Z ]{2,50}$/,
  },
  project: {
    projectName: /^[a-zA-Z0-9 ]{2,50}$/,
    description: /^.{0,500}$/,
  },
  task: {
    title: /^[a-zA-Z0-9 ]{2,50}$/,
    description: /^.{0,500}$/,
  },
};

export default regexRules;
