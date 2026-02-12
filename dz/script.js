const users = [
  { id: 1, name: "Anna", age: 111, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 1, city: "Moscow", isActive: false },
  { id: 3, name: "Ivan", age: 85, city: "Moscow", isActive: true },
  { id: 4, name: "Alexy", age: 44, city: "Moscow", isActive: false }
];

function getActiveUsers(arr) {
  return arr.filter(function(user) {
    return user.isActive === true;
  });
}

const getUserNames = (arr) => {
  return arr.map(function(user) {
    return user.name;
  });
};

function findUserById(arr, id) {
  const result = arr.find(function(user) {
    return user.id === id;
  });

  if (result) {
    return result;
  } else {
    return null;
  }
}

function getUsersStatistics(arr) {
  const total = arr.length;

  const active = arr.filter(function(user) {
    return user.isActive === true;
  }).length;

  const inactive = total - active;

  return {
    total: total,
    active: active,
    inactive: inactive
  };
}

function getAverageAge(arr) {
  if (arr.length === 0) {
    return 0;
  }

  const sum = arr.reduce(function(total, user) {
    return total + user.age;
  }, 0);

  const average = sum / arr.length;

  return average;
}

function groupUsersByCity(arr) {
  return arr.reduce(function(result, user) {

    if (!result[user.city]) {
      result[user.city] = [];
    }

    result[user.city].push(user);

    return result;

  }, {});
}

console.log(getActiveUsers(users));
console.log(getUserNames(users));
console.log(findUserById(users, 2));
console.log(getUsersStatistics(users));
console.log(getAverageAge(users));
console.log(groupUsersByCity(users));
