const users = [
  { name: 'valid user', username: 'standard_user', password: 'secret_sauce', shouldLogin: true },
  { name: 'locked out user', username: 'locked_out_user', password: 'secret_sauce', shouldLogin: false },
  { name: 'wrong password', username: 'standard_user', password: 'wrong', shouldLogin: false },
  { name: 'empty username', username: '', password: 'secret_sauce', shouldLogin: false },
  { name: 'problem user', username: 'problem_user', password: 'secret_sauce', shouldLogin: true },
];

module.exports = { users };