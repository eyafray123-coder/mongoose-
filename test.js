
const mongoose = require('mongoose');

const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
  arrayOfPeople
} = require('./server');

// Convert callback functions into Promises
function runFunction(fn, ...args) {
  return new Promise((resolve, reject) => {
    fn(...args, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

async function runTests() {
  try {
    // Wait for MongoDB connection
    await mongoose.connection.asPromise();
    console.log('Database ready!');

    // 1. Create and save one person
    const person = await runFunction(createAndSavePerson);
    console.log('Person created:', person);

    // 2. Create many people
    const people = await runFunction(
      createManyPeople,
      arrayOfPeople
    );
    console.log('Many people created:', people);

    // 3. Find people by name
    const foundPeople = await runFunction(
      findPeopleByName,
      'Mary'
    );
    console.log('People named Mary:', foundPeople);

    // 4. Find one person by favorite food
    const foundByFood = await runFunction(
      findOneByFood,
      'Pizza'
    );
    console.log('Person who likes Pizza:', foundByFood);

    // 5. Find person by ID
    const foundById = await runFunction(
      findPersonById,
      person._id
    );
    console.log('Person found by ID:', foundById);

    // 6. Add hamburger to favorite foods
    const editedPerson = await runFunction(
      findEditThenSave,
      person._id
    );
    console.log('Person after editing:', editedPerson);

    // 7. Update Mary's age
    const updatedPerson = await runFunction(
      findAndUpdate,
      'Mary'
    );
    console.log('Updated Mary:', updatedPerson);

    // 8. Find people who like Burritos
    const burritoPeople = await runFunction(queryChain);
    console.log('Burrito lovers:', burritoPeople);

    // 9. Delete person by ID
    const deletedPerson = await runFunction(
      removeById,
      person._id
    );
    console.log('Deleted person:', deletedPerson);

    // 10. Delete all people named Mary
    const deletedMary = await runFunction(removeManyPeople);
    console.log('Mary deletion result:', deletedMary);

    console.log('All tests completed successfully!');

  } catch (err) {
    console.error('Test error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
  }
}

runTests();
