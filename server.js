
// Import required packages
const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch((err) => console.error('Connection error:', err));

// 1. Create Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

// Create Person Model
const Person = mongoose.model('Person', personSchema);

// 2. Create and Save a Person
async function createAndSavePerson(done) {
  try {
    const person = new Person({
      name: 'Eya',
      age: 20,
      favoriteFoods: ['Pizza', 'Pasta', 'Burger']
    });

    const data = await person.save();
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 3. Create Many People
async function createManyPeople(arrayOfPeople, done) {
  try {
    const data = await Person.create(arrayOfPeople);
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 4. Find People by Name
async function findPeopleByName(personName, done) {
  try {
    const data = await Person.find({ name: personName });
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 5. Find One Person by Favorite Food
async function findOneByFood(food, done) {
  try {
    const data = await Person.findOne({ favoriteFoods: food });
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 6. Find Person by ID
async function findPersonById(personId, done) {
  try {
    const data = await Person.findById(personId);
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 7. Find, Edit and Save a Person
async function findEditThenSave(personId, done) {
  try {
    const person = await Person.findById(personId);

    if (!person) {
      return done(new Error('Person not found'));
    }

    person.favoriteFoods.push('hamburger');

    const data = await person.save();
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 8. Find and Update a Person
async function findAndUpdate(personName, done) {
  try {
    const data = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true, runValidators: true }
    );

    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 9. Delete One Person by ID
async function removeById(personId, done) {
  try {
    const data = await Person.findByIdAndDelete(personId);
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 10. Delete Many People Named Mary
async function removeManyPeople(done) {
  try {
    const data = await Person.deleteMany({ name: 'Mary' });
    done(null, data);
  } catch (err) {
    done(err);
  }
}

// 11. Chain Query Helpers
async function queryChain(done) {
  try {
    const data = await Person.find({ favoriteFoods: 'Burritos' })
      .sort({ name: 1 })
      .limit(2)
      .select('-age')
      .exec();

    done(null, data);
  } catch (err) {
    done(err);
  }
}

// Sample people
const arrayOfPeople = [
  {
    name: 'Mary',
    age: 25,
    favoriteFoods: ['Burritos', 'Pizza']
  },
  {
    name: 'Ahmed',
    age: 22,
    favoriteFoods: ['Couscous', 'Pasta']
  },
  {
    name: 'Sarra',
    age: 24,
    favoriteFoods: ['Burritos', 'Salad']
  }
];

// Export everything
module.exports = {
  Person,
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
};
